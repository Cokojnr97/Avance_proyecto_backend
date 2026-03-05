function login() {

    // Creamos los usuarios y contraseñas para el administrador y el docente usando let.
    let adminUser = "Administrador";
    let adminPass = "1234";
    let docenteUser = "Docente";
    let docentePass = "5678";
    // usamos document.getElementById para obtener los valores de los campos de usuario y contraseña, y el elemento donde se mostrará el mensaje.
    let usuario = document.getElementById("usuario").value;
    let password = document.getElementById("password").value;
    let mensaje = document.getElementById("mensaje");

    //Acá realizamos la validación de los usuarios y contraseñas utilizando if, else if y else. Si el usuario y la contraseña coinciden con los del administrador, se muestra un mensaje de bienvenida en verde. Si coinciden con los del docente, se muestra un mensaje de bienvenida en azul. Si no coinciden con ninguno de los dos, se muestra un mensaje de error en rojo.
    if (usuario == adminUser & password == adminPass) {
        mensaje.style.color = "green";
        mensaje.innerHTML = "Bienvenido Administración";
    } 
    else if (usuario == docenteUser & password == docentePass) {
        mensaje.style.color = "blue";
        mensaje.innerHTML = "Bienvenido Docente";
    } 
    else {
        mensaje.style.color = "red";
        mensaje.innerHTML = "Usuario o contraseña incorrectos";
    }
}