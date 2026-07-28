import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  const todos = [
    { id: 1, title: "Buy bread", done: true },
    { id: 2, title: "Call mum", done: false },
    { id: 3, title: "Finish homework", done: true },
    { id: 4, title: "Water the plants", done: false },
  ];
  const day = "Monday";
  return (
    <div className={styles.page}>
      <h1>My To-dos</h1>
      <p>Today is {day}</p>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <span style={{ color: todo.done ? "grey" : "black" }}>
              {todo.done ? "☑" : "☐"}
            </span>{" "}
            {todo.title}
          </li>
        ))}
      </ul>
      <p>You have {todos.length} tasks</p>
    </div>
  );
}
