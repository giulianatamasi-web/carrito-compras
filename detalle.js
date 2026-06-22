const productos = [
  {
    id: 1,
    nombre: "Boulevard Libro 1",
    imagen: "boulevard 1.avif",
    descripcion: "Flor M. Salvador, primera entrega de la saga Boulevard.",
    precio: "25.000",
    stock: 25
  },
  {
    id: 2,
    nombre: "Boulevard Libro 2",
    imagen: "boulevard 2.png",
    descripcion: "Flor M. Salvador, segunda entrega de la saga Boulevard.",
    precio: "30.000",
    stock: 18
  },
  {
    id: 3,
    nombre: "Boulevard Libro 3",
    imagen: "boulevard 3.jpg",
    descripcion: "Flor. M. Salvador, tercera entrega de la saga Boulevard.",
    precio: "33.000",
    stock: 30
  },
  {
    id: 4,
    nombre: "Combo 3 Libros Boulevard",
    imagen: "boulevard combo 3.png",
    descripcion: "Flor M. Salvador - Incluye los 3 libros de la saga Boulevard.",
    precio: "90.000",
    stock: 20
  },
  {
    id: 5,
    nombre: "Alas de sangre",
    imagen: "alas de sangre.jpg",
    descripcion: "Rebecca Yarros, primera entrega de la saga Alas.",
    precio: "40.000",
    stock: 16
  },
  {
    id: 6,
    nombre: "Alas de hierro",
    imagen: "alas de hierro.png",
    descripcion: "Rebecca Yarros, segunda entrega de la saga Alas.",
    precio: "38.000",
    stock: 34
  },
  {
    id: 7,
    nombre: "Alas de onix",
    imagen: "alas de onix.png",
    descripcion: "Rebecca Yarros, tercera entrega de la saga Alas.",
    precio: "40.000",
    stock: 12
  },
];


function cargar() {
        let producto = localStorage.getItem("producto")
        let productojson = JSON.parse(producto)
        let parrafo = document.createElement("div")
        parrafo.id= "boxproducto"
        parrafo.innerHTML=`<h2 id="nombre">${productojson.nombre}</h2>
                        <img src="${productojson.imagen}" alt="" id="" width="200">
                        <p id="detalle">${productojson.descripcion}</p>
                        <h3 id="precio">$ ${productojson.precio}</h3>
                        <p id="stock">${productojson.stock}</p>
                        <button id="btndetalle" onclick="verdetalle()">Ver detalle</button>`
        document.getElementById("boxproductos").appendChild(parrafo)
    
}
cargar()