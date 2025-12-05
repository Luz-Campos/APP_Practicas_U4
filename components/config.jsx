import { initializeApp } from "firebase/app";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyDBhSm7iS9FQesmtZ0-SM2vQinBt8vSUns",
  authDomain: "practica4-1.firebaseapp.com",
  projectId: "practica4-1",
  storageBucket: "practica4-1.firebasestorage.app",
  messagingSenderId: "826865335332",
  appId: "1:826865335332:web:a97960775a83ccb2b3acb1"
};

const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);