function saludar (nombre) {
    return new Promise ((resolve, reject) => {

        setTimeout (()=> {

            if (nombre === "juan" ) {
                
                resolve ("hola " + nombre + " bienvenido");

            }else {
                reject ("no te conozco");
            
            }
        }, 2000);

    } );
}

saludar ("juan")

.then (mensaje => {
    console.log(mensaje);
})

.catch ( error => {
 console.error(error);
 
});