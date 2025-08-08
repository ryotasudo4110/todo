'use client'
import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0); // 状態の宣言：初期値は0

    return (
        <div>
        <p>カウント: {count}</p>
        <button onClick={() => setCount(count + 1)}>増やす</button>
        </div>
    );
}