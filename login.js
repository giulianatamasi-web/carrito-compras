
import { auth, provider } from "./firebase.js";

import {
    signInWithEmailAndPassword,
    signInWithPopup
} from "https://www.gstatic.com/firebasejs/10.13.2/firebase-auth.js";

const formulario = document.getElementById("login-form");
const mensaje = document.getElementById("mensaje-login");

formulario.addEventListener("submit", async (e) => {

    e.preventDefault();

    const email = document.getElementById("usuario").value.trim();
    const contraseña = document.getElementById("contraseña").value;

    const boton = document.getElementById("btnlogin");

    boton.disabled = true;
    boton.textContent = "Ingresando...";

    try {

        const resultado = await signInWithEmailAndPassword(
            auth,
            email,
            contraseña
        );

        mensaje.textContent = "¡Bienvenido a BookShop!";

        console.log("Usuario autenticado:", resultado.user.uid);

        window.location.href = "index.html";

    } catch (error) {

        mensaje.textContent = "No se pudo iniciar sesión. Revisá tu correo y contraseña.";

        console.error(error);

    } finally {

        boton.disabled = false;
        boton.textContent = "Iniciar sesión";
    }
});

document.getElementById("btngoogle").addEventListener("click", async () => {

    try {

        await signInWithPopup(auth, provider);

        window.location.href = "index.html";

    } catch (error) {

        mensaje.textContent = "No se pudo ingresar con Google. Intentá nuevamente.";

        console.error(error);
    }
});
