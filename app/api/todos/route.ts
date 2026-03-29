import { randomUUID } from 'crypto';
import { promises as fs } from 'fs';
import { NextRequest, NextResponse } from 'next/server';
import path from 'path';

const dataFile = path.join(process.cwd(), 'data', 'todos.json');

async function readTodos() {
  try {
    const file = await fs.readFile(dataFile, 'utf8');
    return JSON.parse(file);
  } catch (error) {
    if (error instanceof Error && 'code' in error && (error as any).code === 'ENOENT') {
      await fs.mkdir(path.dirname(dataFile), { recursive: true });
      await fs.writeFile(dataFile, '[]');
      return [];
    }
    throw error;
  }
}

async function writeTodos(todos: unknown) {
  await fs.mkdir(path.dirname(dataFile), { recursive: true });
  await fs.writeFile(dataFile, JSON.stringify(todos, null, 2), 'utf8');
}

export async function GET() {
  try {
    const todos = await readTodos();
    const sorted = Array.isArray(todos)
      ? [...todos].sort(
          (a, b) =>
            new Date((b as any).createdAt).getTime() - new Date((a as any).createdAt).getTime()
        )
      : [];
    return NextResponse.json({ success: true, data: sorted }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch todos' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body?.title || typeof body.title !== 'string' || !body.title.trim()) {
      return NextResponse.json(
        { success: false, error: 'Title is required' },
        { status: 400 }
      );
    }

    const todos = await readTodos();
    const now = new Date().toISOString();
    const newTodo = {
      _id: randomUUID(),
      title: body.title.trim(),
      description: typeof body.description === 'string' ? body.description.trim() : '',
      completed: false,
      createdAt: now,
      updatedAt: now,
    };

    const nextTodos = [newTodo, ...(Array.isArray(todos) ? todos : [])];
    await writeTodos(nextTodos);

    return NextResponse.json({ success: true, data: newTodo }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create todo' },
      { status: 500 }
    );
  }
}
