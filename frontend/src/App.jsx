import { useEffect, useState } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "./services/api";
import TaskForm from "./components/Task";
import TaskList from "./components/TaskList";

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

const fetchTasks = async () => {
  setLoading(true);
  setError(""); // ✅ clear previous error

  try {
    const res = await getTasks(filter);
    setTasks(res.data);
  } catch (err) {
    console.error(err); // ✅ debugging
    setError("Failed to fetch tasks");
  } finally {
    setLoading(false);
  }
};

useEffect(() => {
  fetchTasks();
}, [filter]);


  const handleAdd = async (title) => {
    try {
      await createTask({ title });
      fetchTasks();
    } catch {
      setError("Failed to create task");
    }
  };

  const handleToggle = async (task) => {
    try {
      await updateTask(task.id, {
        completed: !task.completed,
      });
      fetchTasks();
    } catch {
      setError("Failed to update task");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      fetchTasks();
    } catch {
      setError("Failed to delete task");
    }
  };


  const handleEdit = async (id, title) => {
  try {
    await updateTask(id, { title });
    fetchTasks();
  } catch {
    setError("Failed to edit task");
  }
};
  return (
     <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6">

        <h1 className="text-2xl font-bold text-center mb-4">
          Task Manager
        </h1>

        <TaskForm onAdd={handleAdd} />

        <div className="flex gap-2 mb-4 justify-center">
  <button
    onClick={() => setFilter("all")}
    className={`px-3 py-1 rounded ${
      filter === "all" ? "bg-blue-500 text-white" : "bg-gray-200"
    }`}
  >
    All
  </button>

  <button
    onClick={() => setFilter("true")}
    className={`px-3 py-1 rounded ${
      filter === "true" ? "bg-blue-500 text-white" : "bg-gray-200"
    }`}
  >
    Completed
  </button>

  <button
    onClick={() => setFilter("false")}
    className={`px-3 py-1 rounded ${
      filter === "false" ? "bg-blue-500 text-white" : "bg-gray-200"
    }`}
  >
    Pending
  </button>
</div>

        {loading && <p className="text-gray-500">Loading...</p>}
        {error && <p className="text-red-500">{error}</p>}

        <TaskList
          tasks={tasks}
          onToggle={handleToggle}
          onDelete={handleDelete}
          onEdit={handleEdit}

        />
      </div>
    </div>
  );
}

export default App;