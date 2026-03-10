import { NextResponse } from 'next/server';
import { getCharacters } from '@/app/services/characters';

export async function GET(req: Request): Promise<Response> {
  const { searchParams } = new URL(req.url);
  const page = Number(searchParams.get('page') || 1);

  try {
    const res = await getCharacters(page);

    return NextResponse.json(res);
  } catch (error) {
    console.error('Error fetch charcaters:', error);

    return NextResponse.json(
      { error: 'Failed to fech characters' },
      { status: 500 },
    );
  }
}
