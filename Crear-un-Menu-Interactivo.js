// Funciones separadas para las operaciones (ejemplo simple)
function sumar(a, b) {
    return a + b;
}

function restar(a, b) {
    return a - b;
}

// Función principal del menú
function menuInteractivo() {
    let opcion;
    const opcionesValidas = [1, 2, 3]; // Lista (Array) de opciones

    // Bucle do...while para mantener el menú
    do {
        console.log("\n--- MENÚ DE OPERACIONES ---");
        console.log("1. Sumar");
        console.log("2. Restar");
        console.log("3. Salir");
        
        // Simulación de entrada de usuario (en entorno real usarías 'prompt' o 'readline')
        // Aquí simulamos que el usuario elige '1' y luego '3' para salir.
        
        // Primera ejecución: elegir 1 (Sumar)
        if (!opcion) {
            opcion = 1; 
            console.log("Opción elegida: 1");
        } 
        // Segunda ejecución: elegir 3 (Salir)
        else if (opcion === 1) {
             opcion = 3;
             console.log("Opción elegida: 3");
        } else {
            break; // Solo para este ejemplo simulado
        }
        
        // Tupla (simulada) de números para operar
        const numeros = [10, 5]; 
        let resultado;

        // Ciclo condicional switch/case
        switch (opcion) {
            case 1:
                resultado = sumar(numeros[0], numeros[1]);
                console.log(`Resultado de la suma (${numeros.join(" + ")}): ${resultado}`);
                break;
            case 2:
                resultado = restar(numeros[0], numeros[1]);
                console.log(`Resultado de la resta (${numeros.join(" - ")}): ${resultado}`);
                break;
            case 3:
                console.log("¡Gracias por usar el menú! Saliendo...");
                break;
            default:
                console.log("Opción no válida. Inténtalo de nuevo.");
        }

    } while (opcionesValidas.includes(opcion) && opcion !== 3);
}

// Llamada a la función
menuInteractivo();