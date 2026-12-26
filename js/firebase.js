
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.7.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyAOvIPRm6SaebI1IA0BOYHH5rON7oHFhjI",
  authDomain: "mototaxisongo27.firebaseapp.com",
  databaseURL: "https://mototaxisongo27-default-rtdb.firebaseio.com",
  projectId: "mototaxisongo27",
  storageBucket: "mototaxisongo27.firebasestorage.app",
  messagingSenderId: "690034509944",
  appId: "1:690034509944:web:31af4795568d2d955b858d"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const database = getDatabase(app);

export default app;
