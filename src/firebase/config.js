import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBmCcSyLEBLEgLqEJ7Zvqv6LyCa6F6yWSM",
  authDomain: "react-firebase-app-53d85.firebaseapp.com",
  projectId: "react-firebase-app-53d85",
  storageBucket: "react-firebase-app-53d85.firebasestorage.app",
  messagingSenderId: "119128670676",
  appId: "1:119128670676:web:e405167a9f2bb884109641"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;