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

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const todos = await readTodos();
    const todo = Array.isArray(todos)
      ? todos.find((item) => (item as any)._id === id)
      : null;

    if (!todo) {
      return NextResponse.json(
        { success: false, error: 'Todo not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: todo }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch todo' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    const todos = await readTodos();

    if (!Array.isArray(todos)) {
      return NextResponse.json(
        { success: false, error: 'Todo store is invalid' },
        { status: 500 }
      );
    }

    const updated = todos.map((item) => {
      if ((item as any)._id !== id) return item;
      return {
        ...(item as any),
        ...body,
        updatedAt: new Date().toISOString(),
      };
    });

    const todo = updated.find((item) => (item as any)._id === id);
    if (!todo) {
      return NextResponse.json(
        { success: false, error: 'Todo not found' },
        { status: 404 }
      );
    }

    await writeTodos(updated);
    return NextResponse.json({ success: true, data: todo }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to update todo' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const todos = await readTodos();

    if (!Array.isArray(todos)) {
      return NextResponse.json(
        { success: false, error: 'Todo store is invalid' },
        { status: 500 }
      );
    }

    const nextTodos = todos.filter((item) => (item as any)._id !== id);
    if (nextTodos.length === todos.length) {
      return NextResponse.json(
        { success: false, error: 'Todo not found' },
        { status: 404 }
      );
    }

    await writeTodos(nextTodos);
    return NextResponse.json(
      { success: true, message: 'Todo deleted successfully' },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to delete todo' },
      { status: 500 }
    );
  }
}
