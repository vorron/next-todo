// app/api/todos/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { getServerToken } from '@/shared/lib/server-auth';

export async function GET(request: NextRequest) {
  try {
    const token = await getServerToken();

    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const response = await fetch(`${process.env.INTERNAL_API_URL}/todos`, {
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      return NextResponse.json({ error: 'Failed to fetch todos' }, { status: response.status });
    }

    const todos = await response.json();
    return NextResponse.json(todos);
  } catch (error) {
    console.error('API route error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const token = await getServerToken();
    const body = await request.json();

    const response = await fetch(`${process.env.INTERNAL_API_URL}/todos`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      return NextResponse.json({ error: 'Failed to create todo' }, { status: response.status });
    }

    const todo = await response.json();
    return NextResponse.json(todo);
  } catch (error) {
    console.error('API route error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
