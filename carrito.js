
const contenedor = document.getElementById("contenido-carrito");

const formatoPrecio = (precio) => {
    return new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: "ARS",
        maximumFractionDigits: 0
    }).format(precio);
};

const obtenerCarrito = () => {
    return JSON.parse(localStorage.getItem("carrito")) || [];
};

const guardarCarrito = (carrito) => {
    localStorage.setItem("carrito", JSON.stringify(carrito));

    window.dispatchEvent(new Event("carritoActualizado"));
};

const calcularTotal = (carrito) => {
    return carrito.reduce((total, producto) => {
        return total + Number(producto.precio) * Number(producto.cantidad);
    }, 0);
};

const cargarCarrito = () => {

    const carrito = obtenerCarrito();

    if (carrito.length === 0) {
        contenedor.innerHTML = `
            <div class="vacio">
                <h3>Tu carrito está vacío</h3>
                <p>¡Todavía hay muchas historias por descubrir!</p>
                <br>
                <a href="productos.html" class="boton">
                    Explorar libros
                </a>
            </div>
        `;
        return;
    }

    let filas = "";

    carrito.forEach((producto, indice) => {

        const subtotal = producto.precio * producto.cantidad;

        filas += `
            <tr>
                <td>
                    <img src="${producto.imagen}" alt="${producto.nombre}">
                </td>

                <td>${producto.nombre}</td>

                <td>${formatoPrecio(producto.precio)}</td>

                <td>
                    <div class="cantidad-carrito">
                        <button data-accion="restar" data-indice="${indice}">−</button>

                        <span>${producto.cantidad}</span>

                        <button data-accion="sumar" data-indice="${indice}">+</button>
                    </div>
                </td>

                <td>${formatoPrecio(subtotal)}</td>

                <td>
                    <button class="btn-eliminar" data-accion="eliminar" data-indice="${indice}">
                        Eliminar
                    </button>
                </td>
            </tr>
        `;
    });

    const total = calcularTotal(carrito);

    contenedor.innerHTML = `
        <div class="tabla-contenedor">
            <table>
                <thead>
                    <tr>
                        <th>Imagen</th>
                        <th>Producto</th>
                        <th>Precio</th>
                        <th>Cantidad</th>
                        <th>Subtotal</th>
                        <th>Editar</th>
                    </tr>
                </thead>

                <tbody>
                    ${filas}
                </tbody>
            </table>
        </div>

        <div class="resumen">
            <h3>Resumen de compra</h3>

            <p>Productos: ${carrito.reduce((suma, p) => suma + p.cantidad, 0)}</p>

            <div class="resumen-total">
                <span>Total</span>
                <span>${formatoPrecio(total)}</span>
            </div>

            <button id="finalizarcompra" class="boton boton-completo">
                Finalizar compra
            </button>

            <button id="vaciarcarrito" class="boton boton-secundario boton-completo">
                Vaciar carrito
            </button>
        </div>
    `;

    contenedor.querySelectorAll("[data-accion]").forEach(boton => {

        boton.addEventListener("click", () => {

            const indice = Number(boton.dataset.indice);
            const accion = boton.dataset.accion;

            const carritoActual = obtenerCarrito();
            const producto = carritoActual[indice];

            if (accion === "sumar") {

                if (producto.cantidad < producto.stock) {
                    producto.cantidad++;
                } else {
                    alert("No hay más stock disponible.");
                }

            } else if (accion === "restar") {

                if (producto.cantidad > 1) {
                    producto.cantidad--;
                } else {
                    const confirmar = confirm("¿Querés eliminar este libro del carrito?");

                    if (confirmar) {
                        carritoActual.splice(indice, 1);
                    }
                }

            } else if (accion === "eliminar") {

                carritoActual.splice(indice, 1);
            }

            guardarCarrito(carritoActual);
            cargarCarrito();
        });
    });

    document.getElementById("vaciarcarrito").addEventListener("click", () => {

        if (confirm("¿Estás seguro de que querés vaciar el carrito?")) {
            guardarCarrito([]);
            cargarCarrito();
        }
    });

    document.getElementById("finalizarcompra").addEventListener("click", finalizarCompra);
};

const finalizarCompra = () => {

    const carrito = obtenerCarrito();

    if (carrito.length === 0) {
        alert("Tu carrito está vacío.");
        return;
    }

    const total = calcularTotal(carrito);

    const confirmar = confirm(
        "El total de tu compra es " + formatoPrecio(total) +
        ". ¿Deseás confirmar el pedido?"
    );

    if (confirmar) {

        alert("¡Gracias por elegir BookShop! Tu pedido fue registrado en esta demostración.");

        guardarCarrito([]);

        cargarCarrito();
    }
};

cargarCarrito();
