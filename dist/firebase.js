import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-analytics.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyAOn2vGvKPAp7joLAA1X-EKWcs-Vem3nLs",
    authDomain: "guided-adaptive-smoothing.firebaseapp.com",
    projectId: "guided-adaptive-smoothing",
    storageBucket: "guided-adaptive-smoothing.firebasestorage.app",
    messagingSenderId: "1046563168305",
    appId: "1:1046563168305:web:57c4196bba703de7723510",
    measurementId: "G-HHYJ6RS321"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);