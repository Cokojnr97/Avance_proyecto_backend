// Obtenemos referencias a los elementos del formulario
let nombreRecurso = document.getElementById("nombreRecurso");
let descRecurso = document.getElementById("descRecurso");
let tipoMaterial = document.getElementById("tipoMaterial");
let link = document.getElementById("link");

// Creamos la función para agregar un recurso, que se ejecutará al hacer clic en el botón "Agregar Recurso". Esta función validará que todos los campos estén completos, mostrará una alerta con los detalles del recurso agregado y luego limpiará los campos del formulario para permitir la entrada de un nuevo recurso. Además, se registrarán los detalles del recurso en la consola.

function agregarRecurso() {

if (nombreRecurso.value === "" || descRecurso.value === "" || tipoMaterial.value === "" || link.value === "") {
    alert("Por favor, complete todos los campos antes de agregar el recurso.");
    return;
}
    let nombre = nombreRecurso.value; // Usamos .value para obtener el valor del campo de texto
    let descripcion = descRecurso.value;
    let tipo = tipoMaterial.value;
    let url = link.value;

    alert("Recurso agregado exitosamente:\nNombre: " + nombre + "\nDescripción: " + descripcion + "\nTipo de Material: " + tipo + "\nLink: " + url);

    console.log("Recurso agregado:");
    console.log("Nombre: " + nombre);
    console.log("Descripción: " + descripcion);
    console.log("Tipo de Material: " + tipo);
    console.log("Link: " + url);

    document.getElementById("nombreRecurso").value = "";
    document.getElementById("descRecurso").value = "";
    document.getElementById("tipoMaterial").value = "";
    document.getElementById("link").value = "";
    }