const Recepcion = require("./Recepcion.js");

const recepcion = new Recepcion();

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

function formatearHora(minutos) {
    const horas = Math.floor(minutos / 60);
    const resto = minutos % 60;

    return String(horas).padStart(2, "0") + ":" +
           String(resto).padStart(2, "0");
}

while (
    indiceLlegada < turnos.length ||
    !recepcion.urgencias.estaVacia() ||
    !recepcion.generales.estaVacia()
) {

    while (
        indiceLlegada < turnos.length &&
        turnos[indiceLlegada].horaLlegada <= horaActual
    ) {
        recepcion.registrarLlegada(turnos[indiceLlegada]);
        indiceLlegada++;
    }

    if (horaActual >= horaLibre) {
        const turno = recepcion.llamarSiguiente();

        if (turno !== null) {
            const espera = horaActual - turno.horaLlegada;

            console.log(
                turno.mascota + " | " +
                turno.tipo + " | Llegada: " +
                formatearHora(turno.horaLlegada) +
                " | Atención: " + formatearHora(horaActual) +
                " | Espera: " + espera + " min"
            );

            if (turno.tipo === "Urgencia") {
                esperaUrgencias += espera;
                cantidadUrgencias++;
            } else {
                esperaGenerales += espera;
                cantidadGenerales++;
            }

            horaLibre = horaActual + 20;
        }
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

const promedioUrgencias = esperaUrgencias / cantidadUrgencias;
const promedioGenerales = esperaGenerales / cantidadGenerales;

console.log("\nPromedio de espera de urgencias:",
    promedioUrgencias.toFixed(2), "min");

console.log("Promedio de espera de generales:",
    promedioGenerales.toFixed(2), "min");