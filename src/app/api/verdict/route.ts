import { NextResponse } from 'next/server';
import { synthesizeWithGeminiStreaming } from '@/lib/gemini';
import { fetchRedditData } from '@/lib/scrapers/reddit';
import { redis } from '@/lib/redis';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const title = searchParams.get('title');
  const test = searchParams.get('test');

  if (!title) return NextResponse.json({ error: 'Title required' }, { status: 400 });

  // Track history
  try {
    await redis.lpush('search_history', title);
    await redis.ltrim('search_history', 0, 49);
  } catch (e) {
    console.error('Failed to save history:', e);
  }

  if (test === 'reddit') {
    try {
      const reddit = await fetchRedditData(title);
      return NextResponse.json({ status: 'ok', reddit });
    } catch (error) {
      return NextResponse.json({ status: 'error', error: error instanceof Error ? error.message : String(error) });
    }
  }

  try {
    console.log("Starting verdict request for:", title);
    // 1. Fetch Reddit comments in real-time
    const reddit = await fetchRedditData(title);
    console.log("Reddit comments fetched:", reddit.topComments.length);
    
    if (!reddit.topComments || reddit.topComments.length === 0) {
        console.log("Too early: No comments found");
        return NextResponse.json({ status: "too_early", message: "No Reddit consensus found." });
    }

    // 2. Setup streaming from Gemini
    console.log("Calling Gemini...");
    if (!process.env.GEMINI_API_KEY) {
        console.error("GEMINI_API_KEY is missing!");
    }
    const stream = await synthesizeWithGeminiStreaming(title, reddit.topComments);
    console.log("Gemini stream initiated");

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const chunk of stream) {
            const text = chunk.text();
            console.log("Chunk received:", text.substring(0, 20) + "...");
            controller.enqueue(encoder.encode(text));
          }
          controller.close();
          console.log("Stream closed");
        } catch (streamError) {
          console.error("Stream processing error:", streamError);
          controller.error(streamError);
        }
      },
    });

    return new Response(readable, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Transfer-Encoding': 'chunked',
      },
    });

  } catch (error) {
    console.error('Aggregator Error:', error);
    let message = 'Failed to synthesize decision.';
    if (error instanceof Error) {
      message += ' Error: ' + error.message;
    }
    return NextResponse.json({ status: 'error', message: message }, { status: 500 });
  }
}
