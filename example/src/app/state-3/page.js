"use client";

import styles from "./page.module.css";
import { useState } from "react";

export default function Page() {
  const [todos, setTodos] = useState([
    { id: 1, title: "Create PR", done: false },
    { id: 2, title: "Create PR 2", done: true },
  ]);
  const [text, setText] = useState("");
  const isEmpty = text.trim() === "";
  const isTooLong = text.length > 40;

  function handleAdd() {
  const newTodo = { id: Date.now(), title: text, done: false };
  setTodos([...todos, newTodo]);
  setText("");
}
  function handleSubmit(e) {
    e.preventDefault();
    if (isEmpty || isTooLong) {
      return;
    }
    console.log("adding task:", text);
    setText("");
  }

  return (
    <div className={styles.page}>
      <h1>To-Do list</h1>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Add a new task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          style={{ backgroundColor: isEmpty || isTooLong ? "grey" : "blue" }}
          disabled={isEmpty}
        >
          Add
        </button>
      </form>
      {isTooLong ? (
        <p style={{ color: "red" }}>Too long: {text.length} / 40 letters</p>
      ) : (
        ""
      )}
    </div>
  );
}
