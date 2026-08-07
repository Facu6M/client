import { useEffect, useState } from "react";
import "./App.css";
import { useTasks } from "./hooks/useTasks";
import TaskList from "./components/TaskList";

function App() {
  const { isLoading, tasks, getTasks, createTasks, deleteTask } = useTasks();
  const [isCreatingTask, setIsCreatingTask] = useState(false);
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    priority: "",
  });

  useEffect(() => {
    getTasks();
  }, []);

  if (isLoading) {
    return <p>Cargando...</p>;
  }

  if (isCreatingTask) {
    return (
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "center",
          marginTop: 50,
        }}
      >
        <form
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
          }}
          onSubmit={async (e) => {
            e.preventDefault();
            try {
              const res = await createTasks(newTask);
              if (res === 201) {
                setIsCreatingTask(false);
              }
            } catch (err) {
              console.log(err);
            }
          }}
        >
          <input
            style={{ border: "none", background: "white", color: "black" }}
            type="text"
            value={newTask.title}
            onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
          />
          <input
            style={{ border: "none", background: "white", color: "black" }}
            type="text"
            value={newTask.description}
            onChange={(e) =>
              setNewTask({ ...newTask, description: e.target.value })
            }
          />
          <input
            style={{ border: "none", background: "white", color: "black" }}
            type="text"
            value={newTask.priority}
            onChange={(e) =>
              setNewTask({ ...newTask, priority: e.target.value })
            }
          />
          <button>Crear usuario</button>
        </form>
      </div>
    );
  }

  return (
    <div>
      {tasks.map((task) => (
        <TaskList task={task} key={task.id} handleDelete={deleteTask} />
      ))}
      <button onClick={() => setIsCreatingTask(true)}>
        Crear una nueva tarea
      </button>
    </div>
  );
}

export default App;
