import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getDatabase
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

import {
  getAuth,
  signInAnonymously
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAjmzLZT-oIId5qI775HS10KkHokWzbfRQ",
  authDomain: "mathematics-mafia.firebaseapp.com",
  databaseURL: "https://mathematics-mafia-default-rtdb.firebaseio.com",
  projectId: "mathematics-mafia",
  storageBucket: "mathematics-mafia.firebasestorage.app",
  messagingSenderId: "1058357004379",
  appId: "1:1058357004379:web:33ea067e72eb2e58dc577e"
};

const app = initializeApp(firebaseConfig);

export const database = getDatabase(app);
export const auth = getAuth(app);

export function loginAnonymously() {
  return signInAnonymously(auth);
}
