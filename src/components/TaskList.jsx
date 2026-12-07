import TaskItem from "./TaskItem";

function TaskList({ tasks }) {
  return (
    <div className="d-flex flex-column gap-2">
      {tasks.map((task) => (
        <TaskItem 
            key={task.id} 
            tache={task}
            />
      ))}
    </div>
  );
}

export default TaskList;
