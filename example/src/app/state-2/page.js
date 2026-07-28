"use client";

import { useState } from "react";

export default function Page() {
  const [text, setText] = useState("");
  const [search, setSearch] = useState("");

  const isEmpty = text.trim() === "";
  const isTooLong = text.length > 40;

  function handleSubmit(e) {
    e.preventDefault();
    if (isEmpty || isTooLong) {
      return;
    }
    console.log("adding task:", text);
    setText("");
  }

  return (
    <div>
      <h1>To-Do list</h1>
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Add a new task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button
          style={{ backgroundColor: (isEmpty || isTooLong) ? "grey" : "blue" }}
          disabled={isEmpty}
        >
          Add
        </button>
      </form>
      {isTooLong ? <p style={{color: "red"}}>Too long: {text.length} / 40 letters</p> : ""}
      
    </div>
  );
}
