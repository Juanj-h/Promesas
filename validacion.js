function obtenerEdad() {
    return new Promise(resolve =>
        setTimeout(() => resolve(17), 2000)
    );
}

function verificarMayorDeEdad(edad) {
    return new Promise((resolve, reject) =>
        edad >= 18
            ? resolve("Eres mayor de edad")
            : reject("Eres menor de edad")
    );
}

obtenerEdad()
    .then(verificarMayorDeEdad)
    .then(console.log)
    .catch(console.log);
