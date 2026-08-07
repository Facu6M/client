import { useState } from "react";

const API_URL = import.meta.env.VITE_API_URL;

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [taskToShow, setTaskToShow] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  //   Anda
  const getTasks = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(API_URL);
      const data = await response.json();
      setTasks(data);
      setTaskToShow(data);
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  const createTasks = async (newTask) => {
    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newTask),
      });
      const data = await response.json();
      setTasks(data);
      setTaskToShow(data);
      return response.status;
    } catch (err) {
      console.log(err);
    }
  };

  const deleteTask = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });
      const newTasks = tasks.filter((t) => t.id !== id);
      setTasks(newTasks);
      setTaskToShow(newTasks);
      return response.status;
    } catch (err) {
      console.log(err);
    }
  };

  const updateTask = async (task) => {
    const taskToSend = { ...task, completed: true };
    try {
      const response = await fetch(`${API_URL}/${task.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(taskToSend),
      });
      const data = await response.json();
      setTasks(data);
      setTaskToShow(data);
      return response.status;
    } catch (err) {
      console.log(err);
    }
  };

  return {
    isLoading,
    tasks,
    setTasks,
    getTasks,
    createTasks,
    deleteTask,
    updateTask,
    taskToShow,
    setTaskToShow,
  };
}
