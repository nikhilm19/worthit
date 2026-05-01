import { NextResponse } from 'next/server';
import { redis } from '@/lib/redis';

export async function GET() {
  try {
    const history = await redis.lrange('search_history', 0, 49);
    // Deduplicate while maintaining order
    const uniqueHistory = Array.from(new Set(history));
    return NextResponse.json({ history: uniqueHistory });
  } catch (error) {
    console.error('History API error:', error);
    return NextResponse.json({ error: 'Failed to fetch history' }, { status: 500 });
  }
}
