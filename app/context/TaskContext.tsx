"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { v4 as uuid } from "uuid";
import { load, save } from "../lib/storage";

/**
 * Types
 */
export type Priority = "Low" | "Medium" | "High";
export type Status = "Todo" | "In Progress" | "Done";

export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: Priority;
  status: Status;
  assigneeId?: string;
  dueDate?: string; // ISO date string
}

export interface Member {
  id: string;
  name: string;
  role: string;
  avatar?: string; // path or URL (optional)
}

interface TaskContextValue {
  tasks: Task[];
  members: Member[];
  addTask: (payload: Omit<Task, "id">) => Task;
  updateTask: (id: string, changes: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  getMemberById: (id?: string) => Member | undefined;
}

/**
 * LocalStorage keys
 */
const KEY_TASKS = "taskflow:tasks:v1";
const KEY_MEMBERS = "taskflow:members:v1";

/**
 * Create context
 */
const TaskContext = createContext<TaskContextValue | undefined>(undefined);

/**
 * Provider
 */
export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [members, setMembers] = useState<Member[]>([]);

  // Seed data (only when localStorage is empty)
  useEffect(() => {
    const persistedMembers = load<Member[]>(KEY_MEMBERS, null as any);
    const persistedTasks = load<Task[]>(KEY_TASKS, null as any);

    if (persistedMembers && Array.isArray(persistedMembers) && persistedMembers.length > 0) {
      setMembers(persistedMembers);
    } else {
      const seedMembers: Member[] = [
        { id: "m1", name: "Aditi Shah", role: "Product Manager", avatar: "/avatars/1.png" },
        { id: "m2", name: "Rahul Patel", role: "Frontend Dev", avatar: "/avatars/2.png" },
        { id: "m3", name: "Priya Desai", role: "Designer", avatar: "/avatars/3.png" },
      ];
      setMembers(seedMembers);
      save(KEY_MEMBERS, seedMembers);
    }

    if (persistedTasks && Array.isArray(persistedTasks) && persistedTasks.length > 0) {
      setTasks(persistedTasks);
    } else {
      const now = Date.now();
      const seedTasks: Task[] = [
        {
          id: uuid(),
          title: "Design landing page",
          description: "Create hero, features and CTA sections",
          priority: "High",
          status: "In Progress",
          assigneeId: "m3",
          dueDate: new Date(now + 3 * 24 * 60 * 60 * 1000).toISOString(),
        },
        {
          id: uuid(),
          title: "Setup repo + CI",
          description: "Initialize monorepo & CI pipeline",
          priority: "Medium",
          status: "Todo",
          assigneeId: "m1",
          dueDate: new Date(now + 7 * 24 * 60 * 60 * 1000).toISOString(),
        },
        {
          id: uuid(),
          title: "Implement auth",
          description: "Email/password + OAuth mock",
          priority: "High",
          status: "Todo",
          assigneeId: "m2",
          dueDate: new Date(now + 5 * 24 * 60 * 60 * 1000).toISOString(),
        },
      ];
      setTasks(seedTasks);
      save(KEY_TASKS, seedTasks);
    }
  }, []);

  // Persist tasks whenever they change
  useEffect(() => {
    save(KEY_TASKS, tasks);
  }, [tasks]);

  const addTask = (payload: Omit<Task, "id">): Task => {
    const t: Task = { ...payload, id: uuid() };
    setTasks((prev) => [t, ...prev]);
    return t;
  };

  const updateTask = (id: string, changes: Partial<Task>) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...changes } : t)));
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const getMemberById = (id?: string) => members.find((m) => m.id === id);

  return (
    <TaskContext.Provider value={{ tasks, members, addTask, updateTask, deleteTask, getMemberById }}>
      {children}
    </TaskContext.Provider>
  );
};

/**
 * Hook
 */
export const useTask = (): TaskContextValue => {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error("useTask must be used inside TaskProvider");
  return ctx;
};
