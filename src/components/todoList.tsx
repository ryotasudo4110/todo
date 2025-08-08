'use client'

type Todo = {
    id: number;
    task: string;
};
import {deleteTask} from '@/lib/todoService';

export default function TodoList({todos,fetchData,}: {todos: Todo[]; fetchData: () => Promise<void>;}) {
    return (
        <div className="mt-10 flex justify-center">
            <ul className="w-full max-w-md">
                {todos.map((item, index) => (
                <li
                    key={index}
                    className="bg-orange-200 rounded-b-md mb-2 p-2 flex items-center justify-between"
                >
                    {item.task}
                    <span 
                    className="cursor-pointer"
                    onClick={async () => {
                        await deleteTask(item.id);
                        await fetchData();
                    }}
                    >
                    ✖
                    </span>
                </li>
                ))}
            </ul>
        </div>
    );
}
