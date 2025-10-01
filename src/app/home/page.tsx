"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signOut } from "firebase/auth";
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  where,
  orderBy,
  doc,
  updateDoc,
} from "firebase/firestore";
import { auth, db } from "../../../utils/firebase";
import { useAnalytics } from "@/hooks/useAnalytics";

const HomePage = () => {
  const [user, setUser] = useState<any>(null);
  const [tasks, setTasks] = useState<any[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [newTaskTime, setNewTaskTime] = useState("");
  const router = useRouter();
  const { log } = useAnalytics();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        log("screen_view", {
          firebase_screen: "home_screen",
          firebase_screen_class: "Home",
        });
      } else {
        router.push("/login");
      }
    });
    return () => unsubscribe();
  }, [router, log]);

  useEffect(() => {
    if (user) {
      const q = query(
        collection(db, "tasks"),
        where("userId", "==", user.uid),
        orderBy("createdAt", "desc")
      );

      const unsubscribe = onSnapshot(q, (snapshot) => {
        const tasksData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setTasks(tasksData);
      });

      return () => unsubscribe();
    }
  }, [user]);

  const handleAddTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (newTaskTitle.trim() === "") return;

    try {
      await addDoc(collection(db, "tasks"), {
        userId: user.uid,
        title: newTaskTitle,
        time: newTaskTime,
        isCompleted: false,
        createdAt: new Date(),
      });
      log("task_added");
      setNewTaskTitle("");
      setNewTaskTime("");
    } catch (error: any) {
      console.error("Erro ao adicionar tarefa:", error.message);
    }
  };

  const handleToggleComplete = async (
    taskId: string,
    currentStatus: boolean
  ) => {
    try {
      const taskRef = doc(db, "tasks", taskId);
      await updateDoc(taskRef, {
        isCompleted: !currentStatus,
      });
      log("task_completed", {
        status: !currentStatus ? "concluida" : "desfeita",
      });
    } catch (error: any) {
      console.error("Erro ao atualizar tarefa:", error.message);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      log("logout");
    } catch (error: any) {
      console.error("Erro ao sair:", error.message);
    }
  };

  if (!user) {
    return <div>Carregando...</div>;
  }

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2>Olá, {user.email}!</h2>
        <button onClick={handleLogout}>Sair</button>
      </div>

      <form onSubmit={handleAddTask}>
        <input
          type="text"
          placeholder="Título da tarefa"
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
        />
        <input
          type="time"
          value={newTaskTime}
          onChange={(e) => setNewTaskTime(e.target.value)}
        />
        <button type="submit">Adicionar Tarefa</button>
      </form>

      <h3>Suas Tarefas</h3>
      <ul>
        {tasks.map((task) => (
          <li
            key={task.id}
            style={{
              textDecoration: task.isCompleted ? "line-through" : "none",
            }}
          >
            <span
              onClick={() => handleToggleComplete(task.id, task.isCompleted)}
            >
              <strong>{task.title}</strong> - {task.time}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default HomePage;
