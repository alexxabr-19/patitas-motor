const Nodo = require("./Nodo.js");

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    agregarAlFinal(dato) {
        const nuevoNodo = new Nodo(dato);

        if (this.cabeza === null) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {
            this.cola.siguiente = nuevoNodo;
            this.cola = nuevoNodo;
        }

        this.tamanio++;
    }

    agregarAlInicio(dato) {
        const nuevoNodo = new Nodo(dato);

        if (this.cabeza === null) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {
            nuevoNodo.siguiente = this.cabeza;
            this.cabeza = nuevoNodo;
        }

        this.tamanio++;
    }

    recorrer(callback) {
        let actual = this.cabeza;

        while (actual !== null) {
            callback(actual.dato);
            actual = actual.siguiente;
        }
    }

    aArreglo() {
        const datos = [];

        this.recorrer(function (dato) {
            datos.push(dato);
        });

        return datos;
    }

    estaVacia() {
        return this.tamanio === 0;
    }

    obtenerTamanio() {
        return this.tamanio;
    }

    buscar(condicion) {
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                return actual.dato;
            }

            actual = actual.siguiente;
        }

        return null;
    }

    insertarDespuesDe(condicion, dato) {
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                const nuevoNodo = new Nodo(dato);

                nuevoNodo.siguiente = actual.siguiente;
                actual.siguiente = nuevoNodo;

                if (actual === this.cola) {
                    this.cola = nuevoNodo;
                }

                this.tamanio++;
                return;
            }

            actual = actual.siguiente;
        }
    }

    eliminar(condicion) {
        let actual = this.cabeza;
        let anterior = null;

        while (actual !== null) {
            if (condicion(actual.dato)) {

                if (anterior === null) {
                    this.cabeza = actual.siguiente;
                } else {
                    anterior.siguiente = actual.siguiente;
                }

                if (actual === this.cola) {
                    this.cola = anterior;
                }

                this.tamanio--;
                return actual.dato;
            }

            anterior = actual;
            actual = actual.siguiente;
        }

        return null;
    }

    tamanioRecursivo() {
    function contar(nodo) {
        if (nodo === null) {
            return 0;
        }

        return 1 + contar(nodo.siguiente);
    }

    return contar(this.cabeza);
}

costoTotalRecursivo() {
    function sumar(nodo) {
        if (nodo === null) {
            return 0;
        }

        return nodo.dato.costo + sumar(nodo.siguiente);
    }

    return sumar(this.cabeza);
}

buscarRecursivo(condicion) {
    function buscar(nodo) {
        if (nodo === null) {
            return null;
        }

        if (condicion(nodo.dato)) {
            return nodo.dato;
        }

        return buscar(nodo.siguiente);
    }

    return buscar(this.cabeza);
}

imprimirAlReves() {
    function imprimir(nodo) {
        if (nodo === null) {
            return;
        }

        imprimir(nodo.siguiente);
        console.log(nodo.dato);
    }

    imprimir(this.cabeza);
}

}


module.exports = ListaEnlazada;

