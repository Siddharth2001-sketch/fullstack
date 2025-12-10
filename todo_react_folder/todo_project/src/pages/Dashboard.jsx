import { useEffect, useState } from "react";
import API from "../api";
import TaskForm from "../components/TaskForm";
import TaskItem from "../components/TaskItem";

export default function Dashboard({ userId, onLogout }) {
  const [tasks, setTasks] = useState([]);

  const fetchTasks = async () => {
    try {
      const res = await API.get(`/tasks/${userId}/`);
      setTasks(res.data);
    } catch (error) {
      console.error(error);
      alert("Error fetching tasks");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div>
      <h1>My To-Do List</h1>
      <button onClick={() => { localStorage.removeItem("userId"); onLogout(); }}>
        Logout
      </button>
      <TaskForm userId={userId} onTaskAdded={fetchTasks} />
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onTaskUpdated={fetchTasks} />
      ))}
    </div>
  );
}
