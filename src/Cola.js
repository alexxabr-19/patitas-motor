const Nodo = require("./Nodo.js");

class Cola {
    constructor() {
        this.frente = null;
        this.final = null;
        this.cantidad = 0;
    }

    encolar(dato) {
        const nuevoNodo = new Nodo(dato);

        if (this.frente === null) {
            this.frente = nuevoNodo;
            this.final = nuevoNodo;
        } else {
            this.final.siguiente = nuevoNodo;
            this.final = nuevoNodo;
        }

        this.cantidad++;
    }

    desencolar() {
        if (this.frente === null) {
            return null;
        }

        const dato = this.frente.dato;

        this.frente = this.frente.siguiente;

        if (this.frente === null) {
            this.final = null;
        }

        this.cantidad--;

        return dato;
    }

    verFrente() {
        if (this.frente === null) {
            return null;
        }

        return this.frente.dato;
    }

    estaVacia() {
        return this.cantidad === 0;
    }

    tamanio() {
        return this.cantidad;
    }
}

module.exports = Cola;