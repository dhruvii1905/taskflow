"use client";

import React, { useEffect, useState } from "react";
import { useTask, Task, Member } from "../context/TaskContext";

type Props = {
  open: boolean;
  onCloseAction: () => void;
  editTask?: Task | null;
};

export default function TaskModal({ open, onCloseAction, editTask }: Props) {
  const { members, addTask, updateTask } = useTask();

  const [title, setTitle] = useState("");

  const [priority, setPriority] = useState<"Low" | "Medium" | "High">("Medium");
  const [status, setStatus] = useState<"Todo" | "In Progress" | "Done">("Todo");
  const [assigneeId, setAssigneeId] = useState<string | "">("");
  const [dueDate, setDueDate] = useState<string>("");

  useEffect(() => {
    if (editTask) {
      setTitle(editTask.title);

      setPriority(editTask.priority);
      setStatus(editTask.status);
      setAssigneeId(editTask.assigneeId || "");
      setDueDate(editTask.dueDate ? editTask.dueDate.substring(0, 10) : "");
    } else {
      setTitle("");

      setPriority("Medium");
      setStatus("Todo");
      setAssigneeId("");
      setDueDate("");
    }
  }, [editTask, open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseAction();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCloseAction]);

  const handleSubmit = () => {
    if (!title.trim()) {
      return;
    }

    const payload: Omit<Task, "id"> = {
      title: title.trim(),
      priority,
      status,
      assigneeId: assigneeId || 'm1',
      dueDate: dueDate ? new Date(dueDate).toISOString() : new Date(Date.now() + 86400000 * 7).toISOString(),
    };

    if (editTask) {
      updateTask(editTask.id, payload);
    } else {
      addTask(payload);
    }
    onCloseAction();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onCloseAction} />

      <div className="z-10 w-full max-w-xl bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
        <h3 className="text-lg font-semibold mb-3">{editTask ? "Edit Task" : "Create Task"}</h3>

        <div className="grid gap-3">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="px-3 py-2 rounded bg-gray-100 dark:bg-gray-700"
            placeholder="Task title"
          />



          <div className="grid grid-cols-3 gap-2">
            <select value={priority} onChange={(e) => setPriority(e.target.value as any)} className="px-3 py-2 rounded bg-gray-100 dark:bg-gray-700">
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <select value={status} onChange={(e) => setStatus(e.target.value as any)} className="px-3 py-2 rounded bg-gray-100 dark:bg-gray-700">
              <option>Todo</option>
              <option>In Progress</option>
              <option>Done</option>
            </select>

            <select value={assigneeId} onChange={(e) => setAssigneeId(e.target.value)} className="px-3 py-2 rounded bg-gray-100 dark:bg-gray-700">
              <option value="">Unassigned</option>
              {members.map((m: Member) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>

          <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className="px-3 py-2 rounded bg-gray-100 dark:bg-gray-700" />

          <div className="flex justify-end gap-3 mt-2">
            <button onClick={onCloseAction} className="px-3 py-1 rounded border">
              Cancel
            </button>
            <button onClick={handleSubmit} className="px-4 py-1 rounded bg-indigo-600 text-white">
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
