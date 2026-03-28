import React from "react";

const getColor = (priority) => {
  switch (priority) {
    case "High":
      return "red";
    case "Medium":
      return "orange";
    case "Low":
      return "green";
    default:
      return "black";
  }
};

function TaskCard({ task, updateStatus, deleteTask }) {
  return (
    <div className="task-card">
      <h3>{task.title}</h3>
      <p style={{ color: getColor(task.priority) }}>
        {task.priority}
      </p>

      {task.status !== "todo" && (
        <button onClick={() => updateStatus(task.id, "todo")}>
          To Do
        </button>
      )}
      {task.status !== "inprogress" && (
        <button onClick={() => updateStatus(task.id, "inprogress")}>
          In Progress
        </button>
      )}
      {task.status !== "completed" && (
        <button onClick={() => updateStatus(task.id, "completed")}>
          Completed
        </button>
      )}

      <button
        className="delete"
        onClick={() => deleteTask(task.id)}
      >
        Delete
      </button>
    </div>
  );
}

export default React.memo(TaskCard);