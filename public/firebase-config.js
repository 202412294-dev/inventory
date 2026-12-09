import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBBVMZf05UefH6AndfOTkfeKazb6RvW3dU",
  authDomain: "inventory-system-5c35b.firebaseapp.com",
  projectId: "inventory-system-5c35b",
  storageBucket: "inventory-system-5c35b.firebasestorage.app",
  messagingSenderId: "993246039425",
  appId: "1:993246039425:web:071b6aabcd3a5471252c80",
  measurementId: "G-65MTEDTXEE"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

const ADMIN_EMAILS = [
  "202412294@gordoncollege.edu.ph",
  "rapada.antonio@gordoncollege.edu.ph"
];
const isAdminEmail = email => ADMIN_EMAILS.includes(String(email || "").trim().toLowerCase());

export { auth, db, ADMIN_EMAILS, isAdminEmail };
