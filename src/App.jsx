import { useEffect, useState } from "react";
import "./App.css";
import { useTasks } from "./hooks/useTasks";
import TaskList from "./components/TaskList";

function App() {
  const {
    isLoading,
    tasks,
    getTasks,
    createTasks,
    deleteTask,
    updateTask,
    taskToShow,
    setTaskToShow,
  } = useTasks();
  const [isCreatingTask, setIsCreatingTask] = useState(false);
  const clearNewTask = {
    title: "",
    description: "",
    priority: "",
  };
  const [newTask, setNewTask] = useState(clearNewTask);

  useEffect(() => {
    getTasks();
  }, []);

  const handleFilter = (isCompleted) => {
    const tasksFilter = tasks.filter((task) => task.completed === isCompleted);
    setTaskToShow(tasksFilter);
  };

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
                setNewTask(clearNewTask);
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
          <button
            style={{
              border: "none",
              background: "#302d31",
              padding: 5,
              borderRadius: 2,
            }}
          >
            Crear tarea
          </button>
          <button
            style={{
              border: "none",
              background: "#6f1e1e",
              padding: 5,
              borderRadius: 2,
            }}
            onClick={() => setIsCreatingTask(false)}
          >
            Volver al menu principal
          </button>
        </form>
      </div>
    );
  }

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          gap: 10,
          marginTop: 20,
        }}
      >
        <button onClick={() => handleFilter(true)}>
          Filtrar por completadas
        </button>
        <button onClick={() => handleFilter(false)}>
          Filtrar por NO completadas
        </button>

        {tasks.length > 0 ? (
          taskToShow.map((task) => (
            <TaskList
              task={task}
              key={task.id}
              handleDelete={deleteTask}
              handleUpdateCompleted={updateTask}
            />
          ))
        ) : (
          <p>No hay tareas disponibles</p>
        )}
      </div>
      <button
        onClick={() => setIsCreatingTask(true)}
        style={{
          border: "none",
          background: "grey",
          padding: 5,
          borderRadius: 2,
          cursor: "pointer",
          marginTop: 10,
        }}
      >
        Crear una nueva tarea
      </button>
    </div>
  );
}

export default App;
