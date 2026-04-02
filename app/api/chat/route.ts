import { NextRequest, NextResponse } from 'next/server';
import { genAI, SYSTEM_PROMPT, SAFETY_SETTINGS } from '@/app/lib/gemini';
import { ratelimit } from '@/app/lib/ratelimit';
import type { Message, ParsedReply } from '@/app/types/chat';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const messages: Message[] = body.messages ?? [];

    if (!messages.length || messages[messages.length - 1].role !== 'user') {
      return NextResponse.json({ error: 'Geçersiz istek.' }, { status: 400 });
    }

    // Rate limiting (optional: only if KV is configured)
    if (process.env.KV_REST_API_URL) {
      try {
        const ip = req.headers.get('x-forwarded-for') ?? '127.0.0.1';
        const { success } = await ratelimit.limit(ip);

        if (!success) {
          return NextResponse.json(
            { error: 'Çok fazla istek gönderdiniz. Lütfen 10 saniye bekleyip tekrar deneyin.' },
            { status: 429 }
          );
        }
      } catch (limitErr) {
        console.error('Rate limiting error (skipping):', limitErr);
      }
    }
    
    const model = genAI.getGenerativeModel({
      model: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
      systemInstruction: SYSTEM_PROMPT,
      safetySettings: SAFETY_SETTINGS,
      // @ts-expect-error the googleSearch tool doesn't exist in the type Tool
      tools: [{ googleSearch: {} }],
    });

    // Build history (all messages except the last user turn)
    const history = messages.slice(0, -1).map((m) => ({
      role: m.role,
      parts: [{ text: m.content }],
    }));

    const chat = model.startChat({ history });

    const lastUserMessage = messages[messages.length - 1].content;
    const result = await chat.sendMessage(lastUserMessage);
    const rawText = result.response.text().trim();

    // Strip markdown code fences if the model wraps JSON in ```json ... ```
    const jsonText = rawText
      .replace(/^```(?:json)?\s*/i, '')
      .replace(/\s*```$/i, '')
      .trim();

    let reply: ParsedReply;
    try {
      reply = JSON.parse(jsonText) as ParsedReply;
      if (typeof reply.answer !== 'string') throw new Error('Invalid shape');
    } catch {
      // Fallback: treat raw text as the answer
      reply = { answer: rawText };
    }

    return NextResponse.json({ reply });
  } catch (err) {
    console.error('[/api/chat] Error:', err);
    return NextResponse.json(
      { error: 'Yapay zeka yanıtı alınırken bir hata oluştu. Lütfen tekrar deneyin.' },
      { status: 500 },
    );
  }
}
