import { useEffect } from "react";
import "./App.css";
import { useTasks } from "./hooks/useTasks";
import TaskList from "./components/TaskList";

function App() {
  const { isLoading, tasks, getTasks } = useTasks();

  useEffect(() => {
    getTasks();
  }, []);

  if (isLoading) {
    return <p>Cargando...</p>;
  }

  return (
    <div>
      {tasks.map((task) => (
        <TaskList task={task} key={task.id} />
      ))}
    </div>
  );
}

export default App;
