function obtenerNumero() {
    return new Promise(resolve =>
        setTimeout(() => resolve(10), 2000)
    );
}

function multiplicarPorDos(numero) {
    return new Promise(resolve =>
        setTimeout(() => resolve(numero * 2), 2000)
    );
}

obtenerNumero()
    .then(multiplicarPorDos)
    .then(console.log)
    .catch(console.error);



//Respuestas 

//1. undefined. no imprime nada.

//2. no hay return.

//3. falto retornar la promesa en el primer .then().

//4. una promesa.