
const actualizarContador = () => {
    const carrito = JSON.parse(localStorage.getItem("carrito")) || [];

    const total = carrito.reduce((suma, producto) => {
        return suma + Number(producto.cantidad || 0);
    }, 0);

    const contador = document.getElementById("contadorcarrito");

    if (contador) {
        contador.textContent = total;
        contador.style.display = total > 0 ? "flex" : "none";
    }
};

actualizarContador();

window.addEventListener("storage", actualizarContador);

window.addEventListener("carritoActualizado", actualizarContador);
