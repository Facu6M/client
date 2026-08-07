import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

export function useTasks() {
  const [tasks, setTasks] = useState("");

  const getTasks = async () => {
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setTasks(data);
    } catch (err) {
      console.log(err);
    }
  };

  return { tasks, getTasks };
}
