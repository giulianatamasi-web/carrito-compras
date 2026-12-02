import { db } from "./firebase.js";
import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/10.13.2/firebase-firestore.js";

// Cuando el stock en Firestore es texto (ej: "disponible") y no un número,
// se permite elegir hasta esta cantidad por compra.
const STOCK_SIN_LIMITE = 99;

// Por si el campo "imagen" en Firestore tiene el nombre del libro en vez del
// nombre del archivo, se busca el archivo por nombre. Lo ideal es guardar en
// Firestore el nombre del archivo (ej: "boulevard 1.avif").
const IMAGENES_POR_NOMBRE = {
    "boulevard libro 1": "boulevard 1.avif",
    "boulevard libro 2": "boulevard 2.png",
    "boulevard libro 3": "boulevard 3.jpg",
    "combo 3 libros boulevard": "boulevard combo 3.png",
    "alas de sangre": "alas de sangre.jpg",
    "alas de hierro": "alas de hierro.png",
    "alas de ónix": "alas de onix.png"
};

const formatoPrecio = (precio) => {
    return new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: "ARS",
        maximumFractionDigits: 0
    }).format(precio);
};

// Evita que texto de la base de datos se interprete como HTML.
const escapar = (texto) => {
    return String(texto ?? "").replace(/[&<>"']/g, (c) => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    }[c]));
};

const resolverImagen = (datos) => {
    const imagen = String(datos.imagen ?? "").trim();

    if (/\.(avif|png|jpe?g|webp|gif|svg)$/i.test(imagen)) {
        return imagen;
    }

    return (
        IMAGENES_POR_NOMBRE[imagen.toLowerCase()] ||
        IMAGENES_POR_NOMBRE[String(datos.nombre ?? "").trim().toLowerCase()] ||
        ""
    );
};

// Devuelve el stock como número (para limitar cantidades) y como texto
// (para mostrarlo). Acepta número, número en texto o texto como "disponible".
const normalizarStock = (valor) => {
    if (typeof valor === "number" && !Number.isNaN(valor)) {
        const n = Math.max(0, valor);
        return { stock: n, stockTexto: `${n} unidades` };
    }

    const texto = String(valor ?? "").trim().toLowerCase();

    if (texto !== "" && !Number.isNaN(Number(texto))) {
        const n = Math.max(0, Number(texto));
        return { stock: n, stockTexto: `${n} unidades` };
    }

    if (/agot|sin stock|no disponible/.test(texto)) {
        return { stock: 0, stockTexto: "Agotado" };
    }

    return { stock: STOCK_SIN_LIMITE, stockTexto: "Disponible" };
};

// Convierte un documento de Firestore en el producto que usa el resto del sitio.
const armarProducto = (documento) => {
    const datos = documento.data();

    return {
        id: documento.id,
        nombre: datos.nombre ?? "",
        imagen: resolverImagen(datos),
        precio: Number(datos.precio) || 0,
        descripcion: datos.descripcion ?? "",
        ...normalizarStock(datos.stock)
    };
};

const obtenerProductos = async () => {
    const snapshot = await getDocs(collection(db, "productos"));

    return snapshot.docs
        .map(armarProducto)
        .sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }));
};

const crearTarjeta = (producto) => {
    const tarjeta = document.createElement("article");

    tarjeta.id = "boxproducto";

    tarjeta.innerHTML = `
        <img src="${escapar(producto.imagen)}" alt="${escapar(producto.nombre)}">

        <h2 id="nombre">${escapar(producto.nombre)}</h2>

        <p id="detalle">${escapar(producto.descripcion)}</p>

        <h3 id="precio">${formatoPrecio(producto.precio)}</h3>

        <p id="stock">Stock: ${escapar(producto.stockTexto)}</p>

        <div class="controles-cantidad">
            <button type="button" data-accion="restar">−</button>
            <span>1</span>
            <button type="button" data-accion="sumar">+</button>
        </div>

        <button class="boton boton-completo" type="button">
            Ver producto
        </button>
    `;

    let cantidad = 1;

    const contador = tarjeta.querySelector(".controles-cantidad span");
    const botonesCantidad = tarjeta.querySelectorAll(".controles-cantidad button");

    botonesCantidad[0].addEventListener("click", () => {
        if (cantidad > 1) {
            cantidad--;
            contador.textContent = cantidad;
        }
    });

    botonesCantidad[1].addEventListener("click", () => {
        if (cantidad < producto.stock) {
            cantidad++;
            contador.textContent = cantidad;
        }
    });

    tarjeta.querySelector(".boton").addEventListener("click", () => {
        const productoSeleccionado = {
            ...producto,
            cantidadSeleccionada: cantidad
        };

        localStorage.setItem(
            "producto",
            JSON.stringify(productoSeleccionado)
        );

        window.location.href = "detalle.html";
    });

    return tarjeta;
};

const cargarProductos = async () => {
    const contenedor = document.getElementById("boxproductos");

    contenedor.innerHTML = `<p class="mensaje">Cargando libros...</p>`;

    try {
        const productos = await obtenerProductos();

        contenedor.innerHTML = "";

        if (productos.length === 0) {
            contenedor.innerHTML = `<p class="mensaje">Todavía no hay libros cargados.</p>`;
            return;
        }

        productos.forEach((producto) => {
            contenedor.appendChild(crearTarjeta(producto));
        });
    } catch (error) {
        console.error("No se pudieron cargar los productos:", error);
        contenedor.innerHTML = `
            <p class="mensaje">
                No pudimos cargar los libros. Probá de nuevo en unos minutos.
            </p>
        `;
    }
};

cargarProductos();



        


           
