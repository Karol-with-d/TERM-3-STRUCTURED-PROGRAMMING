import readline from 'readline';
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const cine = {
    peliculas: [
        { nombre: "Spider-Man: Into the Spider-Verse", clasificacion: "A", duracion: "117 minutos", sala: 1 },
        { nombre: "El Viaje de Chihiro", clasificacion: "A", duracion: "125 minutos", sala: 2 },
        { nombre: "Zootopia 2", clasificacion: "A", duracion: "108 minutos", sala: 3 }
    ]
};

let reservas = {};
let historial = [];
let peliculaSeleccionada = null;

function obtenerOcupados() {
    const sala = peliculaSeleccionada.sala;
    if (!reservas[sala]) {
        reservas[sala] = [];
    }
    return reservas[sala];
}

function mostrarMenu() {
    console.log("-------- BIENVENIDOS A CINE MORALES <3--------");
    console.log("------ SISTEMA DE RESERVACIÓN DE CINE --------");
    
    if (!peliculaSeleccionada) {
        console.log("1. Seleccionar película");
        console.log("2. Historial de reservas");
        console.log("3. Salir");
    } else {
        console.log(`Película seleccionada: ${peliculaSeleccionada.nombre}`);
        console.log(`Sala: ${peliculaSeleccionada.sala}`);
        console.log("1. Mostrar asientos disponibles");
        console.log("2. Reservar asiento");
        console.log("3. Cancelar reserva");
        console.log("4. Volver al menú principal");
    }

    rl.question("Seleccione una opción: ", (opcion) => {
        if (!peliculaSeleccionada) {
            switch (opcion) {
                case "1":
                    mostrarCartelera();
                    break;
                case "2":
                    mostrarHistorial();
                    break;
                case "3":
                    console.log("Saliendo del sistema...");
                    rl.close();
                    break;
                default:
                    console.log("Opción no válida. Intente de nuevo.");
                    mostrarMenu();
                    break;
            }
        } else {
            switch (opcion) {
                case "1":
                    mostrarDisponibles();
                    break;
                case "2":
                    reservarAsiento();
                    break;
                case "3":
                    cancelarReserva();
                    break;
                case "4":
                    peliculaSeleccionada = null;
                    console.log("Regresando al menú principal...");
                    mostrarMenu();
                    break;
                default:
                    console.log("Opción no válida. Intente de nuevo.");
                    mostrarMenu();
                    break;
            }
        }
    });
}

function mostrarCartelera() {
    console.log("--- CARTELERA DE PELÍCULAS ---");
    cine.peliculas.forEach((pelicula, index) => {
        console.log(`${index + 1}. ${pelicula.nombre}`);
        console.log(`   Clasificación: ${pelicula.clasificacion}`);
        console.log(`   Duración: ${pelicula.duracion}`);
        console.log(`   Sala: ${pelicula.sala}`);
    });

    seleccionarPelicula();
}

function seleccionarPelicula() {
    rl.question("Ingrese el número de la película: ", (num) => {
        let numero = parseInt(num);
        
        if (isNaN(numero) || numero < 1 || numero > cine.peliculas.length) {
            console.log("Número de película inválido.");
            return mostrarMenu();
        }

        peliculaSeleccionada = cine.peliculas[numero - 1];
        console.log(`Película seleccionada: ${peliculaSeleccionada.nombre}`);
        mostrarMenu();
    });
}

function mostrarDisponibles() {
    console.log("--- ASIENTOS DISPONIBLES ---");
    console.log(`Película: ${peliculaSeleccionada.nombre}`);
    console.log(`Sala: ${peliculaSeleccionada.sala}`);

    const ocupados = obtenerOcupados();
    let disponibles = [];
    
    for (let i = 1; i <= 10; i++) {
        if (!ocupados.includes(i)) {
            disponibles.push(i);
        }
    }

    if (disponibles.length === 0) {
        console.log("No hay asientos disponibles.");
    } else {
        console.log("Asientos disponibles:");
        disponibles.forEach(num => console.log(`Asiento ${num}`));
    }

    if (ocupados.length > 0) {
        console.log("Asientos ocupados:");
        ocupados.forEach(num => console.log(`Asiento ${num}`));
    }

    mostrarMenu();
}

function reservarAsiento() {
    console.log("--- RESERVAR ASIENTO ---");
    console.log(`Película: ${peliculaSeleccionada.nombre}`);

    rl.question("Ingrese el número del asiento (1-10): ", (num) => {
        let numero = parseInt(num);

        if (isNaN(numero) || numero < 1 || numero > 10) {
            console.log("Número inválido.");
            return mostrarMenu();
        }

        const ocupados = obtenerOcupados();
        
        if (ocupados.includes(numero)) {
            console.log("Ese asiento ya está reservado.");
            return mostrarMenu();
        }

        ocupados.push(numero);
        historial.push({ 
            accion: "Reservado", 
            asiento: numero,
            pelicula: peliculaSeleccionada.nombre,
            sala: peliculaSeleccionada.sala,
            fecha: new Date().toLocaleString() 
        });

        console.log(`Asiento ${numero} reservado exitosamente.`);
        console.log(`Película: ${peliculaSeleccionada.nombre}`);
        console.log(`Sala: ${peliculaSeleccionada.sala}`);
        mostrarMenu();
    });
}

function cancelarReserva() {
    console.log("--- CANCELAR RESERVA ---");

    rl.question("Ingrese el número del asiento a cancelar (1-10): ", (num) => {
        let numero = parseInt(num);

        if (isNaN(numero) || numero < 1 || numero > 10) {
            console.log("Número inválido.");
            return mostrarMenu();
        }

        const sala = peliculaSeleccionada.sala;
        const ocupados = obtenerOcupados();
        
        if (!ocupados.includes(numero)) {
            console.log("Ese asiento no está reservado.");
            return mostrarMenu();
        }

        reservas[sala] = ocupados.filter(a => a !== numero);
        historial.push({ 
            accion: "Cancelado", 
            asiento: numero,
            pelicula: peliculaSeleccionada.nombre,
            sala: peliculaSeleccionada.sala,
            fecha: new Date().toLocaleString() 
        });

        console.log(`Reserva del asiento ${numero} cancelada.`);
        mostrarMenu();
    });
}

function mostrarHistorial() {
    console.log("--- HISTORIAL DE RESERVAS ---");

    if (historial.length === 0) {
        console.log("No hay historial aún.");
    } else {
        historial.forEach(h => {
            console.log(`${h.accion} → Asiento ${h.asiento} | Película: ${h.pelicula || 'N/A'} | Sala: ${h.sala || 'N/A'} | Fecha: ${h.fecha}`);
        });
    }

    mostrarMenu();
}

mostrarMenu();