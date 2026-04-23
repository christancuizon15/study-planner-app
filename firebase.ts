import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBr6kDx2ghnPoY83fmnbyYJxi4CyesdCZQ",
  authDomain: "adv-102-final-project.firebaseapp.com",
  projectId: "adv-102-final-project",
  storageBucket: "adv-102-final-project.firebasestorage.app",
  messagingSenderId: "3169540118",
  appId: "1:3169540118:web:a575a6bd0532898d53fd37",
  measurementId: "G-MZEDV2XCVC"
};

// ✅ THIS LINE FIXES YOUR ERROR
let app;

if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApp();
}

export const auth = getAuth();
export const db = getFirestore(app);