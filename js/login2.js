function login() {

    // Creamos los usuarios y contraseñas para el administrador y el docente usando let.
    let adminUser = "Administrador";
    let adminPass = "1234";

    let docenteUser = "Docente";
    let docentePass = "5678";

    //Acá realizamos la validación de los usuarios y contraseñas utilizando if, else if y else. Si el usuario y la contraseña coinciden con los del administrador, se muestra un mensaje de bienvenida en verde. Si coinciden con los del docente, se muestra un mensaje de bienvenida en azul. Si no coinciden con ninguno de los dos, se muestra un mensaje de error en rojo.
    let usuario = prompt("Ingrese su usuario:");
    let contraseña = prompt("Ingrese su contraseña:");

    if (usuario == adminUser & contraseña == adminPass) {
        alert("Bienvenido Administración");
    } 
    else if (usuario == docenteUser & contraseña == docentePass) {
        alert("Bienvenido Docente");
    } 
    else {
        alert("Usuario o contraseña incorrectos");
    }
}