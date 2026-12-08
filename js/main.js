
/* ==========================================
   WEEP-INDUMENTARIA
========================================== */

// Colección inicial de productos
const productosIniciales = [
    {
        id: 1,
        nombre: "Remera retro",
        precio: 15000,
        stock: 10
    },
    {
        id: 2,
        nombre: "Campera vintage",
        precio: 35000,
        stock: 5
    },
    {
        id: 3,
        nombre: "Pantalón clásico",
        precio: 25000,
        stock: 8
    }
];

// Clave utilizada para guardar los productos
const claveStorage = "weepProductos";

// Recuperamos los productos guardados
const productosGuardados = JSON.parse(
    localStorage.getItem(claveStorage) ?? "null"
);

// Seleccionamos los productos
const productos = Array.isArray(productosGuardados)
    ? productosGuardados
    : productosIniciales;

// Guardar los productos actuales en localStorage
function guardarProductos() {
    localStorage.setItem(
        claveStorage,
        JSON.stringify(productos)
    );
}

// Guardamos los productos iniciales si todavía no existen datos
if (productosGuardados === null) {
    guardarProductos();
}

// Selección de elementos del DOM
const formulario = document.querySelector("#formulario-producto");
const inputNombre = document.querySelector("#nombre-producto");
const inputPrecio = document.querySelector("#precio-producto");
const inputStock = document.querySelector("#stock-producto");
const contenedorProductos = document.querySelector("#contenedor-productos");
const inputBusqueda = document.querySelector("#busqueda-producto");
const mensaje = document.querySelector("#mensaje");


/* ==========================================
   RENDERIZADO DINÁMICO
========================================== */

// Función para proteger los nombres ingresados
function escaparHTML(texto) {
    return texto.replace(/[&<>"']/g, caracter => {
        const caracteres = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return caracteres[caracter];
    });
}

// Función para mostrar los productos
function renderizarProductos(listaProductos) {

    // Limpiamos el contenedor
    contenedorProductos.innerHTML = "";

    // Recorremos el array
    listaProductos.forEach(({ id, nombre, precio, stock }) => {
        
        // Determinar el estado del stock
         const estadoStock = stock > 0
          ? `Stock disponible: ${stock}`
                : "Sin stock";
       
                contenedorProductos.innerHTML += `
              <div class="tarjeta-producto">

               <h3>${escaparHTML(nombre)}</h3>
               <p>Precio: $${precio.toLocaleString("es-AR")}</p>

                <p>${estadoStock}</p>

                 <button class="boton-eliminar" data-id="${id}">
                    Eliminar
                </button>

            </div>
        `;
    });
}


/* ==========================================
   ACTUALIZAR LA VISTA
========================================== */

function actualizarVista(mensajeAccion = "") {

    // Obtenemos el texto de búsqueda
    const textoBuscado = inputBusqueda.value.toLowerCase().trim();

    // Filtramos los productos
    const productosFiltrados = productos.filter(producto =>
        producto.nombre.toLowerCase().includes(textoBuscado)
    );

    // Renderizamos los productos filtrados
    renderizarProductos(productosFiltrados);

    // Mostramos el mensaje correspondiente
    if (mensajeAccion !== "") {

        mensaje.textContent = mensajeAccion;
        mensaje.className = "mensaje-exito";

    } else if (textoBuscado !== "" && productosFiltrados.length === 0) {

        mensaje.textContent = "No se encontraron productos.";
        mensaje.className = "mensaje-error";

    } else {

        mensaje.textContent = "";
        mensaje.className = "";
    }
}

// Mostrar productos al iniciar la página
actualizarVista();


/* ==========================================
   AGREGAR PRODUCTOS
========================================== */

formulario.addEventListener("submit", (event) => {

    // Evitamos recargar la página
    event.preventDefault();

    // Capturamos los valores
    const nombre = inputNombre.value.trim();
    const precio = Number(inputPrecio.value);
    const stock = Number(inputStock.value);

    // Validamos los datos
    if (
        nombre === "" ||
        !Number.isFinite(precio) ||
        precio <= 0 ||
        !Number.isInteger(stock) ||
        stock < 0
     ) {

        mensaje.textContent = "Por favor, ingresá datos válidos.";
        mensaje.className = "mensaje-error";

        return;
     }

     // Creamos el nuevo objeto
     const nuevoProducto = {
        id: Date.now(),
        nombre: nombre,
        precio: precio,
        stock: stock
     };

     // Agregamos el producto al array
       productos.push(nuevoProducto);

     // Guardamos el array actualizado
       guardarProductos();

     // Actualizamos la vista respetando la búsqueda
     actualizarVista(`${nombre} agregado correctamente.`);

      // Limpiamos el formulario
        formulario.reset();
});


/* ==========================================
   ELIMINAR PRODUCTOS
========================================== */

contenedorProductos.addEventListener("click", (event) => {

    // Verificamos si se hizo click en eliminar
    if (event.target.classList.contains("boton-eliminar")) {

        // Obtenemos el ID
        const idProducto = Number(event.target.dataset.id);

        // Buscamos el producto
        const productoEliminado = productos.find(
            producto => producto.id === idProducto
        );

        // Verificamos que exista
        if (!productoEliminado) {
            return;
        }

        // Filtramos el array
        const productosActualizados = productos.filter(
            producto => producto.id !== idProducto
        );

        // Actualizamos el array original
          productos.length = 0;
         productos.push(...productosActualizados);

         // Guardamos el array actualizado
             guardarProductos();

         // Actualizamos la vista
           actualizarVista(
           `${productoEliminado.nombre} eliminado correctamente.`
          );
    }
});


/* ==========================================
   BUSCAR PRODUCTOS
========================================== */

inputBusqueda.addEventListener("input", () => {

    // Actualizamos la vista según lo que escribimos
    actualizarVista();
});
