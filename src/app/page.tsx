'use client';

import { useEffect, useState } from 'react';
import { addTask, getTodos } from '@/lib/todoService';
import TodoList from "@/components/todoList";

export default function Home() {
  const [todos, setTodos] = useState<any[]>([]);
  const [input, setInput] = useState('');

  // データ取得
  const fetchData = async () => {
    const data = await getTodos();
    setTodos(data ?? []);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // 追加ボタンを押したときの処理
  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    await addTask(input.trim());
    setInput('');
    await fetchData();
  };

  return (
    <section className="text-center mt-30 mb-2 text-2xl font-medium">
      <h3>Todo App</h3>

      <form className="mt-3" onSubmit={handleAdd}>
        <input
          type="text"
          className="shadow-lg p-1 outline-none"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          className="ml-2 shadow-md border-1 px-1 py-1 rounded-lg bg-green-100"
          type="submit"
        >
          追加
        </button>
      </form>

      <TodoList todos={todos} fetchData={fetchData} />
    </section>
  );
}
