import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { TaskContext } from "../context/TaskContext";
import TaskForm from "../components/TaskForm";

export default function AddTask() {
  const { addTask } = useContext(TaskContext);
  const navigate = useNavigate();

  const handleAdd = (title, priority) => {
    const newTask = {
      id: Date.now(),
      title,
      status: "todo",
      priority,
    };
    addTask(newTask);
    navigate("/tasks");
  };

  return (
    <div className="add-task-page">
      <h2>Add New Task</h2>
      <TaskForm addTask={handleAdd} />
    </div>
  );
}