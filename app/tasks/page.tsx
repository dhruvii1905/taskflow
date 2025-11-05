"use client";

import { useState } from "react";
import TaskTable from "../components/TaskTable";
import TaskModal from "../components/TaskModal";
import { useTask } from "../context/TaskContext";
import ConfirmationModal from "../components/ConfirmationModal";
import { PlusCircle } from "lucide-react";

export default function TasksPage() {
  const { tasks, deleteTask } = useTask();
  const [open, setOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [editTask, setEditTask] = useState<any>(null);

  const handleAdd = () => {
    setEditTask(null);
    setOpen(true);
  };

  const handleEdit = (task: any) => {
    setEditTask(task);
    setOpen(true);
  };

  const handleDelete = (id: string) => {
    setConfirmDelete(id);
  };

  const confirmDeleteAction = () => {
    if (confirmDelete) deleteTask(confirmDelete);
    setConfirmDelete(null);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Tasks</h1>
        <button
          onClick={handleAdd}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition"
        >
          <PlusCircle size={20} />
          Add Task
        </button>
      </div>

      {/* Task Table */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
        <TaskTable onEdit={handleEdit} onDelete={handleDelete} tasks={tasks} />
      </div>

      {/* Modals */}
      {open && (
        <TaskModal
          open={open}
          onCloseAction={() => setOpen(false)}
          editTask={editTask}
        />
      )}

      {confirmDelete && (
        <ConfirmationModal
          open={!!confirmDelete}
          onConfirmAction={confirmDeleteAction}
          onCancelAction={() => setConfirmDelete(null)}
          message="Are you sure you want to delete this task?"
        />
      )}
    </div>
  );
}
