
const producto = JSON.parse(localStorage.getItem("producto"));

const contenedor = document.getElementById("detalleproducto");

let cantidad = producto
    ? Number(producto.cantidadSeleccionada || 1)
    : 1;

const formatoPrecio = (precio) => {
    return new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: "ARS",
        maximumFractionDigits: 0
    }).format(precio);
};

const cargarDetalle = () => {

    if (!producto) {
        contenedor.innerHTML = `
            <div class="vacio">
                <h3>No seleccionaste ningún libro</h3>
                <a href="productos.html" class="boton">
                    Volver a productos
                </a>
            </div>
        `;
        return;
    }

    contenedor.innerHTML = `
        <div class="detalle-producto">

            <div class="detalle-imagen">
                <img src="${producto.imagen}" alt="${producto.nombre}">
            </div>

            <div class="detalle-info">

                <p>LIBRO DISPONIBLE EN BOOKSHOP</p>

                <h2>${producto.nombre}</h2>

                <div class="precio">
                    ${formatoPrecio(producto.precio)}
                </div>

                <p>${producto.descripcion}</p>

                <p class="mensaje">
                    Stock disponible: ${producto.stock} unidades
                </p>

                <div class="controles-cantidad">
                    <button id="restar" type="button">−</button>
                    <span id="cantidad">${cantidad}</span>
                    <button id="sumar" type="button">+</button>
                </div>

                <button class="boton boton-completo" id="agregar" type="button">
                    Agregar al carrito
                </button>

                <p id="mensaje" class="mensaje-formulario"></p>

                <a href="productos.html" class="boton boton-secundario boton-completo">
                    Seguir comprando
                </a>

            </div>
        </div>
    `;

    document.getElementById("restar").addEventListener("click", () => {
        if (cantidad > 1) {
            cantidad--;
            actualizarCantidad();
        }
    });

    document.getElementById("sumar").addEventListener("click", () => {
        if (cantidad < producto.stock) {
            cantidad++;
            actualizarCantidad();
        }
    });

    document.getElementById("agregar").addEventListener("click", agregarCarrito);
};

const actualizarCantidad = () => {
    document.getElementById("cantidad").textContent = cantidad;
};

const agregarCarrito = () => {

    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    const existente = carrito.find(item => item.id === producto.id);

    if (existente) {

        if (existente.cantidad + cantidad > producto.stock) {
            document.getElementById("mensaje").textContent =
                "No hay suficiente stock para agregar esa cantidad.";
            return;
        }

        existente.cantidad += cantidad;

    } else {

        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            imagen: producto.imagen,
            precio: Number(producto.precio),
            cantidad: cantidad,
            stock: producto.stock
        });
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));

    window.dispatchEvent(new Event("carritoActualizado"));

    window.location.href = "carrito.html";
};

cargarDetalle();
