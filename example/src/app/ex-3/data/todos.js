import Image from "next/image";
import styles from "./page.module.css";
import {counDone, countLeft, formatTitle} from "./utils/todo"

const list = [
  { id: 1, title: "Buy bread", done: false, priority: "high" },
  { id: 2, title: "Call mum", done: true, priority: "low" },
  { id: 3, title: "Finish homework", done: false, priority: "normal" },
  { id: 3, title: "Water the plants", done: false, priority: "normal" },
  { id: 3, title: "Read 10 pages", done: false, priority: "high" },
];

