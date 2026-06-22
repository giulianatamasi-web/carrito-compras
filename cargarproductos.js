const productos = [
  {
    id: 1,
    nombre: "Boulevard Libro 1",
    imagen: "boulevard 1.avif",
    precio: "25.000",
    stock: 25
  },
  {
    id: 2,
    nombre: "Boulevard Libro 2",
    imagen: "boulevard 2.png",
    precio: "30.000",
    stock: 18
  },
  {
    id: 3,
    nombre: "Boulevard Libro 3",
    imagen: "boulevard 3.jpg",
    precio: "33.000",
    stock: 30
  },
  {
    id: 4,
    nombre: "Combo 3 Libros Boulevard",
    imagen: "boulevard combo 3.png",
    precio: "90.000",
    stock: 20
  },
  {
    id: 5,
    nombre: "Alas de sangre",
    imagen: "alas de sangre.jpg",
    precio: "40.000",
    stock: 16
  },
  {
    id: 6,
    nombre: "Alas de hierro",
    imagen: "alas de hierro.png",
    precio: "38.000",
    stock: 34
  },
  {
    id: 7,
    nombre: "Alas de onix",
    imagen: "alas de onix.png",
    precio: "40.000",
    stock: 12
  },
];

function cargar() {
    for (let i = 0; i < productos.length; i = i + 1) {

        let parrafo = document.createElement("div");
        parrafo.id = "boxproducto";

        parrafo.innerHTML = `
            <h2 id="nombre">${productos[i].nombre}</h2>
            <img src="${productos[i].imagen}" alt="" width="200">
            <p id="detalle">${productos[i].descripcion || ""}</p>
            <h3 id="precio">$ ${productos[i].precio}</h3>
            <p id="stock">Stock: ${productos[i].stock}</p>

            <div>
                <button onclick="cambiarCantidad(${productos[i].id}, -1)">-</button>
                <span id="cantidad-${productos[i].id}">1</span>
                <button onclick="cambiarCantidad(${productos[i].id}, 1)">+</button>
            </div>

            <br>

            <button id="btndetalle" onclick="verdetalle(${productos[i].id})">
                Ver detalle
            </button>
        `;

        document.getElementById("boxproductos").appendChild(parrafo);
    }
}

cargar();

function cambiarCantidad(idProducto, valor) {

    let cantidadElemento = document.getElementById(`cantidad-${idProducto}`);
    let cantidad = parseInt(cantidadElemento.textContent);

    cantidad += valor;

    let producto = productos.find(
        producto => producto.id === idProducto
    );

    if (cantidad < 1) {
        cantidad = 1;
    }

    if (cantidad > producto.stock) {
        cantidad = producto.stock;
    }

    cantidadElemento.textContent = cantidad;
}

function verdetalle(idproducto) {

    const buscarProducto = productos.find(
        producto => producto.id === parseInt(idproducto)
    );

    // Guardar también la cantidad seleccionada
    const cantidad = parseInt(
        document.getElementById(`cantidad-${idproducto}`).textContent
    );

    buscarProducto.cantidadSeleccionada = cantidad;

    let productojson = JSON.stringify(buscarProducto);

    localStorage.setItem("producto", productojson);

    window.location.href = "detalle.html";
}