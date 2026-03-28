import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { TaskContext } from "../context/TaskContext";
import TaskColumn from "../components/TaskColumn";
import StatCard from "../components/StatCard";

export default function TaskBoard() {
  const { tasks, updateStatus, deleteTask } = useContext(TaskContext);

  const tasksByStatus = {
    todo: tasks.filter((t) => t.status === "todo"),
    inprogress: tasks.filter((t) => t.status === "inprogress"),
    completed: tasks.filter((t) => t.status === "completed"),
  };

  return (
    <div className="task-board-container">
      <div className="task-board-header">
        <h1>Task Board</h1>
        <Link to="/add-task" className="add-task-link">
          + Add New Task
        </Link>
      </div>

      <div className="stats-container">
        <StatCard title="To Do" count={tasksByStatus.todo.length} />
        <StatCard title="In Progress" count={tasksByStatus.inprogress.length} />
        <StatCard title="Completed" count={tasksByStatus.completed.length} />
        <StatCard title="Total Tasks" count={tasks.length} />
      </div>

      <div className="task-board">
        <TaskColumn
          title="To Do"
          tasks={tasksByStatus.todo}
          updateStatus={updateStatus}
          deleteTask={deleteTask}
        />
        <TaskColumn
          title="In Progress"
          tasks={tasksByStatus.inprogress}
          updateStatus={updateStatus}
          deleteTask={deleteTask}
        />
        <TaskColumn
          title="Completed"
          tasks={tasksByStatus.completed}
          updateStatus={updateStatus}
          deleteTask={deleteTask}
        />
      </div>
    </div>
  );
}