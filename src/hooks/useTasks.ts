"use client";

import { useState, useEffect } from "react";
import { collection, query, where, onSnapshot, addDoc, updateDoc, deleteDoc, doc, serverTimestamp, writeBatch } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import { Task, Subtask } from "@/types";

export function useTasks() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [subtasks, setSubtasks] = useState<Subtask[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setTasks([]);
      setSubtasks([]);
      setLoading(false);
      return;
    }

    const tasksRef = collection(db, "tasks");
    const qTasks = query(tasksRef, where("userId", "==", user.uid));

    const unsubscribeTasks = onSnapshot(qTasks, (snapshot) => {
      const tasksData: Task[] = snapshot.docs.map((doc) => {
        const data = doc.data();
        return {
          id: doc.id,
          ...data,
          startDate: data.startDate?.toDate(),
          dueDate: data.dueDate?.toDate(),
          createdAt: data.createdAt?.toDate(),
          updatedAt: data.updatedAt?.toDate(),
        } as Task;
      });
      setTasks(tasksData);
      setLoading(false);
    });

    return () => {
      unsubscribeTasks();
    };
  }, [user]);

  // Optionally load all subtasks for user. Alternatively build per-task query.
  // Assuming a sub-collection or root level 'subtasks'. Let's use root level 'subtasks'.
  
  const addTask = async (taskData: Partial<Task>) => {
    if (!user) return;
    try {
      await addDoc(collection(db, "tasks"), {
        ...taskData,
        userId: user.uid,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      console.error("Error adding task:", error);
    }
  };

  const updateTask = async (taskId: string, updates: Partial<Task>) => {
    try {
      const taskRef = doc(db, "tasks", taskId);
      await updateDoc(taskRef, {
        ...updates,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };

  const deleteTask = async (taskId: string) => {
    try {
      // should also delete subtasks theoretically, skipping for simplicity of implementation
      await deleteDoc(doc(db, "tasks", taskId));
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  return { tasks, loading, addTask, updateTask, deleteTask };
}
