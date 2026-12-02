import { db, auth, provider } from "./firebase.js";
import { productosIniciales } from "./productos-iniciales.js";

import {
    doc,
    writeBatch
} from "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js";

import {
    signInWithPopup,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/10.13.2/firebase-auth.js";

const botonIngresar = document.getElementById("ingresar");
const botonSubir = document.getElementById("subir");
const estado = document.getElementById("estado");

onAuthStateChanged(auth, (usuario) => {
    botonSubir.disabled = !usuario;

    estado.textContent = usuario
        ? `Ingresaste como ${usuario.email}. Ya podés subir los libros.`
        : "Primero ingresá con tu cuenta de Google.";
});

botonIngresar.addEventListener("click", async () => {
    try {
        await signInWithPopup(auth, provider);
    } catch (error) {
        console.error(error);
        estado.textContent = "No se pudo ingresar con Google. Intentá nuevamente.";
    }
});

botonSubir.addEventListener("click", async () => {
    botonSubir.disabled = true;
    estado.textContent = "Subiendo libros...";

    try {
        const lote = writeBatch(db);

        // Cada libro se guarda en la colección "productos" con su número como id.
        // Si ya existe uno con ese id, se reemplaza.
        productosIniciales.forEach(({ id, ...datos }) => {
            lote.set(doc(db, "productos", String(id)), datos);
        });

        await lote.commit();

        estado.textContent = `Listo: se subieron ${productosIniciales.length} libros a Firebase.`;
    } catch (error) {
        console.error(error);
        estado.textContent =
            "Firebase no permitió subir los libros. Revisá que las reglas estén publicadas y que hayas ingresado con el correo de administradora.";
    } finally {
        botonSubir.disabled = false;
    }
});
