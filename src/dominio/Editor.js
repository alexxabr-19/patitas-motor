const Pila = require("../estructuras/Pila.js");

class Editor {
    constructor(registro) {
        this.registro = registro;
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    agregar(mascota, atencion) {
        this.registro.registrarAtencion(mascota, atencion);

        const historial = this.registro.historiales[mascota];

        this.pilaDeshacer.apilar({
            tipo: "agregar",
            mascota: mascota,
            atencion: atencion,
            posicion: historial.obtenerTamanio() - 1
        });

        this.pilaRehacer = new Pila();
    }

    eliminar(mascota, condicion) {
        const historial = this.registro.historiales[mascota];

        if (historial === undefined) {
            return;
        }

        let posicion = 0;

        const atencion = historial.eliminar(function (dato) {
            if (condicion(dato)) {
                return true;
            }

            posicion++;
            return false;
        });

        if (atencion === null) {
            return;
        }

        this.pilaDeshacer.apilar({
            tipo: "eliminar",
            mascota: mascota,
            atencion: atencion,
            posicion: posicion
        });

        this.pilaRehacer = new Pila();
    }

    insertarEnPosicion(historial, posicion, atencion) {
        if (posicion === 0) {
            historial.agregarAlInicio(atencion);
        } else {
            let indice = 0;

            historial.insertarDespuesDe(function () {
                if (indice === posicion - 1) {
                    return true;
                }

                indice++;
                return false;
            }, atencion);
        }
    }

    eliminarEnPosicion(historial, posicion) {
        let indice = 0;

        historial.eliminar(function () {
            if (indice === posicion) {
                return true;
            }

            indice++;
            return false;
        });
    }

    deshacer() {
        const accion = this.pilaDeshacer.desapilar();

        if (accion === null) {
            return;
        }

        const historial = this.registro.historiales[accion.mascota];

        if (accion.tipo === "agregar") {
            this.eliminarEnPosicion(historial, accion.posicion);
        } else {
            this.insertarEnPosicion(
                historial,
                accion.posicion,
                accion.atencion
            );
        }

        this.pilaRehacer.apilar(accion);
    }

    rehacer() {
        const accion = this.pilaRehacer.desapilar();

        if (accion === null) {
            return;
        }

        const historial = this.registro.historiales[accion.mascota];

        if (accion.tipo === "agregar") {
            this.insertarEnPosicion(
                historial,
                accion.posicion,
                accion.atencion
            );
        } else {
            this.eliminarEnPosicion(historial, accion.posicion);
        }

        this.pilaDeshacer.apilar(accion);
    }
}

module.exports = Editor;