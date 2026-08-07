import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

export function useTasks() {
  const [tasks, setTasks] = useState("");
  const [isLoading, setIsLoading] = useState(true);

  const getTasks = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setTasks(data);
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  return { tasks, getTasks };
  return { isLoading, tasks, getTasks };
}
