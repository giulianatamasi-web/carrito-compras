
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js";

import {
    getAuth,
    GoogleAuthProvider
} from "https://www.gstatic.com/firebasejs/10.13.2/firebase-auth.js";

const firebaseConfig = {
    apiKey: "AIzaSyAf_mlH-sM1Irr1HFzuLytXou5PYi2zebQ",
    authDomain: "al-toque-roque.firebaseapp.com",
    projectId: "al-toque-roque",
    storageBucket: "al-toque-roque.firebasestorage.app",
    messagingSenderId: "109086536804",
    appId: "1:109086536804:web:9ed68f4923f080073cdb71",
    measurementId: "G-NX7Q0TJEH9"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
