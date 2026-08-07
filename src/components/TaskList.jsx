const TaskList = ({ task, handleDelete, handleUpdateCompleted }) => {
  return (
    <div
      style={{
        backgroundColor: "#2c2929",
        padding: 10,
        borderRadius: 10,
        width: 200,
      }}
    >
      <p>{task.title} </p>
      <p>{task.description} </p>
      <p>{task.priority} </p>
      <p>{task.completed ? "Esta completada" : "Esta incompleta"} </p>
      <p>{task.createdAt} </p>
      <div
        style={{
          marginTop: 20,
          display: "flex",
          gap: 20,
          justifyContent: "center",
        }}
      >
        <button
          style={{
            border: "none",
            background: "#b52a2a",
            padding: 5,
            borderRadius: 2,
            cursor: "pointer",
          }}
          onClick={() => handleDelete(task.id)}
        >
          Eliminar tarea
        </button>
        {!task.completed && (
          <button
            style={{
              border: "none",
              background: "#2fa329",
              padding: 5,
              borderRadius: 2,
              cursor: "pointer",
            }}
            onClick={() => handleUpdateCompleted(task)}
          >
            Marcar como completada
          </button>
        )}
      </div>
    </div>
  );
};

export default TaskList;
