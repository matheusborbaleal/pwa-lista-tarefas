"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import {
  collection,
  onSnapshot,
  query,
  where,
  orderBy,
} from "firebase/firestore";
import { auth, db } from "../../../utils/firebase";
import { useAnalytics } from "@/hooks/useAnalytics";

const DashboardPage = () => {
  const [user, setUser] = useState<any>(null);
  const [completedTasks, setCompletedTasks] = useState<any[]>([]);
  const router = useRouter();
  const { log } = useAnalytics();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        log("screen_view", {
          firebase_screen: "dashboard_screen",
          firebase_screen_class: "Dashboard",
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
        where("isCompleted", "==", true),
        orderBy("createdAt", "desc")
      );

      const unsubscribe = onSnapshot(q, (snapshot) => {
        const tasksData = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setCompletedTasks(tasksData);
      });

      return () => unsubscribe();
    }
  }, [user]);

  if (!user) {
    return <div>Carregando...</div>;
  }

  return (
    <div>
      <h2>Dashboard de Tarefas Concluídas</h2>
      <h3>Total de Tarefas Concluídas: {completedTasks.length}</h3>
      <ul>
        {completedTasks.map((task) => (
          <li key={task.id}>
            <strong>{task.title}</strong> - {task.time}
          </li>
        ))}
      </ul>
      <p>
        <a href="/home">Voltar para a lista de tarefas</a>
      </p>
    </div>
  );
};

export default DashboardPage;
