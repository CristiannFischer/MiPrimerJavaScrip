function iniciar() {
    let total = 0;
    let seguir = true;

    while (seguir) {
        let opcion = prompt(
            "¿Que deseas hacer?\n" +
            "1. Agregar precio\n" +
            "2. Mostrar total\n" +
            "3. Salir"
        );

        if (opcion === "1") {
            let precio = Number(prompt("Ingresa el precio:"));

            if (precio > 0) {
                total = total + precio;
                alert("Precio agregado.");
            } else {
                alert("Precio invalido.");
            }

        } else if (opcion === "2") {
            alert("Total: $" + total);

        } else if (opcion === "3") {
            seguir = false;
            alert("¡Nos vemos!");
        } else {
            alert("Opción invalida.");
        }
    }
}

iniciar();



