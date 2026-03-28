import { createContext, useState } from "react";

export const TaskContext = createContext();

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([
    { id: 1, title: "React Component Refactoring", status: "todo", priority: "High" },
    // status string needs to match what TaskCard and TaskBoard expect
    { id: 2, title: "Build Auth System", status: "inprogress", priority: "High" },
    { id: 3, title: "Fix Login Bug", status: "completed", priority: "High" }
  ]);

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const updateStatus = (id, status) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, status } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, updateStatus, deleteTask }}>
      {children}
    </TaskContext.Provider>
  );
};