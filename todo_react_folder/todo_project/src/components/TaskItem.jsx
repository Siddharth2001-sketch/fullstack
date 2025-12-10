import API from "../api";

export default function TaskItem({ task, onTaskUpdated }) {
  const toggleStatus = async () => {
    try {
      await API.patch(`/tasks/update/${task.id}/`, {
        status: task.status === "pending" ? "completed" : "pending",
      });
      onTaskUpdated();
    } catch (error) {
      console.error(error);
      alert("Error updating task");
    }
  };

  const deleteTask = async () => {
    try {
      await API.delete(`/tasks/delete/${task.id}/`);
      onTaskUpdated();
    } catch (error) {
      console.error(error);
      alert("Error deleting task");
    }
  };

  return (
    <div>
      <h3 style={{ textDecoration: task.status === "completed" ? "line-through" : "none" }}>
        {task.title}
      </h3>
      <p>{task.description}</p>
      <button onClick={toggleStatus}>
        {task.status === "pending" ? "Complete" : "Undo"}
      </button>
      <button onClick={deleteTask}>Delete</button>
      <hr />
    </div>
  );
}
