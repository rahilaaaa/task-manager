import { useState, useEffect } from "react";

function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(task.title);


  useEffect(() => {
    setNewTitle(task.title);
  }, [task.title]);

  const handleSave = () => {
    if (!newTitle.trim()) return;
    onEdit(task.id, newTitle);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    setNewTitle(task.title);
  };

  return (
    <div className="flex justify-between items-center bg-gray-50 p-3 rounded border">

      {/* ✅ Title / Input */}
      {isEditing ? (
        <input
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          className="border px-2 py-1 rounded flex-1 mr-2"
        />
      ) : (
        <span
          className={`flex-1 ${
            task.completed ? "line-through text-gray-400" : ""
          }`}
        >
          {task.title}
        </span>
      )}

      <div className="flex gap-2">

  {isEditing ? (
    <>
      {/* ✅ Save */}
      <button
        onClick={handleSave}
        className="text-sm bg-blue-500 text-white px-2 py-1 rounded hover:bg-blue-600"
      >
        Save
      </button>

      {/* ✅ Cancel */}
      <button
        onClick={handleCancel}
        className="text-sm bg-gray-400 text-white px-2 py-1 rounded hover:bg-gray-500"
      >
        Cancel
      </button>
    </>
  ) : (
    <>
      {/* ✅ Toggle */}
      <button
        onClick={() => onToggle(task)}
        className="text-sm bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600"
      >
        {task.completed ? "Undo" : "Done"}
      </button>

      {/* ✅ Edit */}
      <button
        onClick={() => setIsEditing(true)}
        className="text-sm bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
      >
        Edit
      </button>

      {/* ✅ Delete */}
      <button
        onClick={() => onDelete(task.id)}
        className="text-sm bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
      >
        Delete
      </button>
    </>
  )}

</div>

    </div>
  );
}

export default TaskItem;