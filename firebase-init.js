// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDBYo9-54UCQSAm6R_bdMaashsWuB4QJgk",
  authDomain: "el-faseeh.firebaseapp.com",
  projectId: "el-faseeh",
  storageBucket: "el-faseeh.firebasestorage.app",
  messagingSenderId: "918421870686",
  appId: "1:918421870686:web:254256fc0ddbb5ec77bccf"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export { app, db, auth, storage };
