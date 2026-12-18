const Recepcion = require("./dominio/Recepcion.js");
const RegistroClinico = require("./dominio/RegistroClinico.js");
const Editor = require("./dominio/Editor.js");

function formatearHora(minutos) {
    const horas = Math.floor(minutos / 60);
    const resto = minutos % 60;

    return String(horas).padStart(2, "0") + ":" +
        String(resto).padStart(2, "0");
}

function simularManana() {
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
    const correcciones = [];

    function registrarAtencionTerminada(turno) {
        const atencion = {
            fecha: "12/12",
            motivo: turno.motivo,
            veterinario: "Dra. Ríos",
            costo: 50000
        };

        if (turno.mascota === "Luna") {
            editor.agregar("Toby", atencion);
            correcciones.push("Error: atención de Luna registrada en Toby.");

            editor.deshacer();
            correcciones.push("Se deshizo el registro incorrecto.");

            editor.agregar("Luna", atencion);
            correcciones.push("Atención registrada correctamente en Luna.");

            editor.deshacer();
            correcciones.push("Deshacer: se retiró la atención de Luna.");

            editor.rehacer();
            correcciones.push("Rehacer: se restauró la atención de Luna.");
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

    return {
        registro: registro,
        recepcion: recepcion,
        reporteAtenciones: reporteAtenciones,
        correcciones: correcciones,
        promedioUrgencias: esperaUrgencias / cantidadUrgencias,
        promedioGenerales: esperaGenerales / cantidadGenerales
    };
}

function mostrarReporte(resultado) {
    for (const turno of resultado.reporteAtenciones) {
        console.log(
            turno.mascota + " | " +
            turno.tipo + " | Llegada: " +
            formatearHora(turno.horaLlegada) +
            " | Atención: " + formatearHora(turno.horaAtencion) +
            " | Espera: " + turno.espera + " min"
        );
    }

    console.log("\nPromedio de urgencias:",
        resultado.promedioUrgencias.toFixed(2), "min");

    console.log("Promedio de generales:",
        resultado.promedioGenerales.toFixed(2), "min");
}

function mostrarHistoriales(registro) {
    for (const mascota in registro.historiales) {
        const historial = registro.historiales[mascota];

        console.log("\nMascota: " + mascota);

        historial.recorrer(function(atencion) {
            console.log(atencion);
        });

        console.log("Número de atenciones:", historial.obtenerTamanio());
    }
}

if (require.main === module) {
    const resultado = simularManana();

    for (const mensaje of resultado.correcciones) {
        console.log(mensaje);
    }

    console.log("\nREPORTE DE ATENCIÓN");
    mostrarReporte(resultado);

    console.log("\nHISTORIALES ACTUALIZADOS");
    mostrarHistoriales(resultado.registro);

    console.log("\nPrueba de recepción vacía:");
    resultado.recepcion.llamarSiguiente();
}

module.exports = {
    simularManana,
    mostrarReporte,
    mostrarHistoriales
};