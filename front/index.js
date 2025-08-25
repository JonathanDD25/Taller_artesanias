const API_URL_ARTESANOS = "http://localhost:3000/api/artesanos";
const API_URL_PRODUCTOS = "http://localhost:3000/api/productos";
const API_URL_VENTAS = "http://localhost:3000/api/ventas";

const dataForm = document.getElementById("dataForm");
const contenedorCards = document.getElementById("contenedorCards");
const templateCard = document.getElementById("templateCard");

// Variables globales
let entidadActual = "";
let datos = {
    artesanos: [],
    productos: [],
    ventas: []
};

// Cambiar vista
function cambiarVista(vista) {
    entidadActual = vista;
    contenedorCards.innerHTML = "";
    document.getElementById("tituloForm").innerText = `Formulario de ${vista}`;

  // Generar inputs dinámicos
    const formCampos = document.getElementById("formCampos");
    formCampos.innerHTML = "";

    if (vista === "artesanos") {
    formCampos.innerHTML = `
        <label>Nombre: <input type="text" id="nombre" required></label><br>
        <label>Especialidad: <input type="text" id="especialidad" required></label><br>
    `;
    } else if (vista === "productos") {
    formCampos.innerHTML = `
        <label>Nombre: <input type="text" id="nombre" required></label><br>
        <label>Precio: <input type="number" id="precio" required></label><br>
    `;
    } else if (vista === "ventas") {
    formCampos.innerHTML = `
        <label>Producto: <input type="text" id="producto" required></label><br>
        <label>Cantidad: <input type="number" id="cantidad" required></label><br>
    `;
    }

    mostrarDatos();
}

// Resetear formulario
function resetForm() {
    dataForm.reset();
    document.getElementById("id_registro").value = "";
}

// Guardar registro
dataForm.onsubmit = function (e) {
    e.preventDefault();

    const id = document.getElementById("id_registro").value;

    let nuevoRegistro = {};

    if (entidadActual === "artesanos") {
    nuevoRegistro = {
        id: id || Date.now(),
        nombre: document.getElementById("nombre").value,
        especialidad: document.getElementById("especialidad").value
    };
  } else if (entidadActual === "productos") {
    nuevoRegistro = {
      id: id || Date.now(),
      nombre: document.getElementById("nombre").value,
      precio: document.getElementById("precio").value
    };
  } else if (entidadActual === "ventas") {
    nuevoRegistro = {
      id: id || Date.now(),
      producto: document.getElementById("producto").value,
      cantidad: document.getElementById("cantidad").value
    };
  }

  if (id) {
    // Editar
    datos[entidadActual] = datos[entidadActual].map(registro =>
      registro.id == id ? nuevoRegistro : registro
    );
  } else {
    // Nuevo
    datos[entidadActual].push(nuevoRegistro);
  }

  resetForm();
  mostrarDatos();
};

// Mostrar registros
function mostrarDatos() {
  contenedorCards.innerHTML = "";

  datos[entidadActual].forEach(registro => {
    const card = templateCard.content.cloneNode(true);

    card.querySelector(".tituloCard").innerText =
      registro.nombre || registro.producto;
    card.querySelector(".detalleCard").innerText = JSON.stringify(registro);

    card.querySelector(".btn-editar").onclick = () => {
      document.getElementById("id_registro").value = registro.id;
      if (entidadActual === "artesanos") {
        document.getElementById("nombre").value = registro.nombre;
        document.getElementById("especialidad").value = registro.especialidad;
      } else if (entidadActual === "productos") {
        document.getElementById("nombre").value = registro.nombre;
        document.getElementById("precio").value = registro.precio;
      } else if (entidadActual === "ventas") {
        document.getElementById("producto").value = registro.producto;
        document.getElementById("cantidad").value = registro.cantidad;
      }
    };

    card.querySelector(".btn-eliminar").onclick = () => {
      datos[entidadActual] = datos[entidadActual].filter(r => r.id !== registro.id);
      mostrarDatos();
    };

    contenedorCards.appendChild(card);
  });
}