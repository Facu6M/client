const TaskList = ({ task, handleDelete }) => {
  return (
    <div>
      <p>{task.title} </p>
      <p>{task.description} </p>
      <p>{task.priority} </p>
      <p>{task.isCompleted} </p>
      <p>{task.createdAt} </p>
      <p onClick={() => handleDelete(task.id)}>Eliminar tarea</p>
    </div>
  );
};

export default TaskList;
