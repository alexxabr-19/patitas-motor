const Recepcion = require("./Recepcion.js");
const RegistroClinico = require("./RegistroClinico.js");
const Editor = require("./Editor.js");

const recepcion = new Recepcion();
const registro = new RegistroClinico();
const editor = new Editor(registro);

const turnos = [
    { horaLlegada: 480, mascota: "Toby", tipo: "General", motivo: "Control de vacunas" },
    { horaLlegada: 485, mascota: "Max", tipo: "General", motivo: "Revisión de piel" },
    { horaLlegada: 490, mascota: "Luna", tipo: "Urgencia", motivo: "Intoxicación" },
    { horaLlegada: 500, mascota: "Simón", tipo: "General", motivo: "Corte de uñas" },
    { horaLlegada: 505, mascota: "Kira", tipo: "Urgencia", motivo: "Herida en pata" },
    { horaLlegada: 520, mascota: "Nala", tipo: "General", motivo: "Desparasitación" },
    { horaLlegada: 540, mascota: "Rocky", tipo: "Urgencia", motivo: "Dificultad para respirar" }
];

let horaActual = 480;
let horaLibre = 480;
let indiceLlegada = 0;

let esperaUrgencias = 0;
let esperaGenerales = 0;

let cantidadUrgencias = 0;
let cantidadGenerales = 0;

let turnoEnAtencion = null;
const reporteAtenciones = [];

function formatearHora(minutos) {
    const horas = Math.floor(minutos / 60);
    const resto = minutos % 60;

    return String(horas).padStart(2, "0") + ":" +
        String(resto).padStart(2, "0");
}

function registrarAtencionTerminada(turno) {
    const atencion = {
        fecha: "12/12",
        motivo: turno.motivo,
        veterinario: "Dra. Ríos",
        costo: 50000
    };

    if (turno.mascota === "Luna") {
        editor.agregar("Toby", atencion);
        console.log("Error: atención de Luna registrada en Toby.");

        editor.deshacer();
        console.log("Se deshizo el registro incorrecto.");

        editor.agregar("Luna", atencion);
        console.log("Atención registrada correctamente en Luna.");
    } else {
        editor.agregar(turno.mascota, atencion);
    }
}

while (
    indiceLlegada < turnos.length ||
    !recepcion.urgencias.estaVacia() ||
    !recepcion.generales.estaVacia() ||
    turnoEnAtencion !== null
) {
    while (
        indiceLlegada < turnos.length &&
        turnos[indiceLlegada].horaLlegada <= horaActual
    ) {
        recepcion.registrarLlegada(turnos[indiceLlegada]);
        indiceLlegada++;
    }

    if (turnoEnAtencion !== null && horaActual >= horaLibre) {
        registrarAtencionTerminada(turnoEnAtencion);
        turnoEnAtencion = null;
    }

    if (horaActual >= horaLibre && (
        !recepcion.urgencias.estaVacia() ||
        !recepcion.generales.estaVacia()
    )) {
        const turno = recepcion.llamarSiguiente();
        const espera = horaActual - turno.horaLlegada;

        reporteAtenciones.push({
            mascota: turno.mascota,
            tipo: turno.tipo,
            horaLlegada: turno.horaLlegada,
            horaAtencion: horaActual,
            espera: espera
        });

        if (turno.tipo === "Urgencia") {
            esperaUrgencias += espera;
            cantidadUrgencias++;
        } else {
            esperaGenerales += espera;
            cantidadGenerales++;
        }

        turnoEnAtencion = turno;
        horaLibre = horaActual + 20;
    }

    if (indiceLlegada < turnos.length) {
        const proximaLlegada = turnos[indiceLlegada].horaLlegada;

        if (horaLibre > horaActual && horaLibre < proximaLlegada) {
            horaActual = horaLibre;
        } else {
            horaActual = proximaLlegada;
        }
    } else {
        horaActual = horaLibre;
    }
}

console.log("\nREPORTE DE ATENCIÓN");

for (const turno of reporteAtenciones) {
    console.log(
        turno.mascota + " | " +
        turno.tipo + " | Llegada: " +
        formatearHora(turno.horaLlegada) +
        " | Atención: " + formatearHora(turno.horaAtencion) +
        " | Espera: " + turno.espera + " min"
    );
}

const promedioUrgencias = esperaUrgencias / cantidadUrgencias;
const promedioGenerales = esperaGenerales / cantidadGenerales;

console.log("\nPromedio de espera de urgencias:",
    promedioUrgencias.toFixed(2), "min");

console.log("Promedio de espera de generales:",
    promedioGenerales.toFixed(2), "min");

console.log("\nHISTORIALES ACTUALIZADOS");

for (const mascota in registro.historiales) {
    const historial = registro.historiales[mascota];

    console.log("\nMascota: " + mascota);

    historial.recorrer(function (atencion) {
        console.log(atencion);
    });

    console.log("Número de atenciones:", historial.obtenerTamanio());
}

console.log("\nPrueba de recepción vacía:");
recepcion.llamarSiguiente();