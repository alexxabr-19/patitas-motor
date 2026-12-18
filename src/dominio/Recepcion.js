const Cola = require("../estructuras/Cola.js");

class Recepcion {
    constructor() {
        this.urgencias = new Cola();
        this.generales = new Cola();
    }

    registrarLlegada(turno) {
        if (turno.tipo === "Urgencia") {
            this.urgencias.encolar(turno);
        } else {
            this.generales.encolar(turno);
        }
    }

    llamarSiguiente() {
        if (!this.urgencias.estaVacia()) {
            return this.urgencias.desencolar();
        } else if (!this.generales.estaVacia()) {
            return this.generales.desencolar();
        } else {
            console.log("No hay turnos en espera.");
            return null;
        }
    }
}

module.exports = Recepcion;