import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyAFGkFj8Q2M14_4wXEWevkvx5kFw9T31Y0",
  authDomain: "eilishtv-3976d.firebaseapp.com",
  projectId: "eilishtv-3976d",
  storageBucket: "eilishtv-3976d.firebasestorage.app",
  messagingSenderId: "935552878836",
  appId: "1:935552878836:web:abec45bf47d2ffd92f76a1",
  measurementId: "G-PQ3K5W3WJE"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

const signupButton = document.getElementById("signup-btn");

signupButton.addEventListener("click", () => {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    createUserWithEmailAndPassword(auth, email, password)
        .then(() => {
            alert("Account created!");
            window.location.href = "login.html";
        })
        .catch((error) => {
            alert(error.message);
        });
});