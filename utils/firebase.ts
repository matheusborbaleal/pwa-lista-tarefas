import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAvxG0JgLZkz7gurVNp5hE1XWlacw5T_4o",
  authDomain: "meu-app-de-tarefas-feb20.firebaseapp.com",
  projectId: "meu-app-de-tarefas-feb20",
  storageBucket: "meu-app-de-tarefas-feb20.firebasestorage.app",
  messagingSenderId: "554978880723",
  appId: "1:554978880723:web:009862a615ad0e67d23826",
  measurementId: "G-10MMQPZZ0P",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);


export { app, auth, db };
