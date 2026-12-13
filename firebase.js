import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-app.js";

import { getDatabase } from "https://www.gstatic.com/firebasejs/11.0.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAjmzLZT-oIId5qI775HS10kKhokwzbfRQ",
  authDomain: "mathematics-mafia.firebaseapp.com",
  databaseURL: "https://mathematics-mafia-default-rtdb.firebaseio.com",
  projectId: "mathematics-mafia",
  storageBucket: "mathematics-mafia.firebasestorage.app",
  messagingSenderId: "1058357004379",
  appId: "1:1058357004379:web:33ea067e72eb2e58dc577e",
  measurementId: "G-KD3BB2SCGL"
};

const app = initializeApp(firebaseConfig);

export const database = getDatabase(app);
