import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDMwNmhEP6hKjWyDKHekO5oKh8LmSSJBX8",
  authDomain: "assg4arnav.firebaseapp.com",
  projectId: "assg4arnav",
  storageBucket: "assg4arnav.firebasestorage.app",
  messagingSenderId: "92978141343",
  appId: "1:92978141343:web:f629a862e61efa69aceaaa"
};


const app = initializeApp(firebaseConfig);
export const FirebaseDB = getFirestore(app);