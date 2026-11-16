
const productos = [
    {
        id: 1,
        nombre: "Boulevard Libro 1",
        imagen: "boulevard 1.avif",
        precio: 40000,
        stock: 25,
        descripcion: "Una historia de amor, emociones y decisiones que dejan huella."
    },
    {
        id: 2,
        nombre: "Boulevard Libro 2",
        imagen: "boulevard 2.png",
        precio: 38000,
        stock: 18,
        descripcion: "Continuá descubriendo esta historia llena de sentimientos."
    },
    {
        id: 3,
        nombre: "Boulevard Libro 3",
        imagen: "boulevard 3.jpg",
        precio: 41000,
        stock: 30,
        descripcion: "Una nueva parte de la colección Boulevard."
    },
    {
        id: 4,
        nombre: "Combo 3 Libros Boulevard",
        imagen: "boulevard combo 3.png",
        precio: 90000,
        stock: 20,
        descripcion: "Llevate los tres libros de Boulevard en un solo combo."
    },
    {
        id: 5,
        nombre: "Alas de sangre",
        imagen: "alas de sangre.jpg",
        precio: 40000,
        stock: 16,
        descripcion: "Una aventura de fantasía, desafíos y secretos."
    },
    {
        id: 6,
        nombre: "Alas de hierro",
        imagen: "alas de hierro.png",
        precio: 38000,
        stock: 34,
        descripcion: "Continuá la aventura de esta colección fantástica."
    },
    {
        id: 7,
        nombre: "Alas de ónix",
        imagen: "alas de onix.png",
        precio: 40000,
        stock: 12,
        descripcion: "Una historia que continúa expandiendo este universo."
    }
];

const formatoPrecio = (precio) => {
    return new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: "ARS",
        maximumFractionDigits: 0
    }).format(precio);
};

const cargarProductos = () => {
    const contenedor = document.getElementById("boxproductos");

    productos.forEach(producto => {
        const tarjeta = document.createElement("article");

        tarjeta.id = "boxproducto";

        tarjeta.innerHTML = `
            <img src="${producto.imagen}" alt="${producto.nombre}">

            <h2 id="nombre">${producto.nombre}</h2>

            <p id="detalle">${producto.descripcion}</p>

            <h3 id="precio">${formatoPrecio(producto.precio)}</h3>

            <p id="stock">Disponibles: ${producto.stock}</p>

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

        contenedor.appendChild(tarjeta);
    });
};

cargarProductos();
