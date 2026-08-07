const TaskList = ({ task }) => {
  return (
    <div>
      <p>{task.title} </p>
      <p>{task.description} </p>
      <p>{task.priority} </p>
      <p>{task.isCompleted} </p>
    </div>
  );
};

export default TaskList;
