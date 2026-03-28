import React from "react";
import TaskCard from "./TaskCard";

export default function TaskColumn({
  title,
  tasks,
  updateStatus,
  deleteTask,
}) {
  return (
    <div className="column">
      <h2>{title}</h2>
      {tasks.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          updateStatus={updateStatus}
          deleteTask={deleteTask}
        />
      ))}
    </div>
  );
}