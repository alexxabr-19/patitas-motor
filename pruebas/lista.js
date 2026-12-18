const ListaEnlazada = require("../src/ListaEnlazada.js");
const assert = require("assert");

function verificar(lista, esperado) {
    assert.deepStrictEqual(lista.aArreglo(), esperado);
    assert.strictEqual(lista.tamanio, esperado.length);
    assert.strictEqual(lista.obtenerTamanio(), esperado.length);
    assert.strictEqual(lista.estaVacia(), esperado.length === 0);

    if (esperado.length === 0) {
        assert.strictEqual(lista.cabeza, null);
        assert.strictEqual(lista.cola, null);
    } else {
        assert.strictEqual(lista.cabeza.dato, esperado[0]);
        assert.strictEqual(lista.cola.dato, esperado[esperado.length - 1]);
        assert.strictEqual(lista.cola.siguiente, null);
    }

    if (esperado.length === 1) {
        assert.strictEqual(lista.cabeza, lista.cola);
    }

    console.log("OK:", esperado);
}


console.log("Pruebas de agregar al final");

const listaFinal = new ListaEnlazada();

verificar(listaFinal, []);

// Caso 1: lista vacía
listaFinal.agregarAlFinal("A");
verificar(listaFinal, ["A"]);

// Caso 2: lista con un nodo
listaFinal.agregarAlFinal("B");
verificar(listaFinal, ["A", "B"]);

// Caso 3: lista con varios nodos
listaFinal.agregarAlFinal("C");
verificar(listaFinal, ["A", "B", "C"]);


console.log("\nPruebas de agregar al inicio");

const listaInicio = new ListaEnlazada();

verificar(listaInicio, []);

// Caso 4: lista vacía
listaInicio.agregarAlInicio("A");
verificar(listaInicio, ["A"]);

// Caso 5: lista con un nodo
listaInicio.agregarAlInicio("B");
verificar(listaInicio, ["B", "A"]);

// Caso 6: lista con varios nodos
listaInicio.agregarAlInicio("C");
verificar(listaInicio, ["C", "B", "A"]);


console.log("\nPruebas del MiniReto 3 - Día 1");

const lista = new ListaEnlazada();

// Caso 1: eliminar en una lista vacía
console.log("Eliminar en lista vacía");

assert.strictEqual(lista.eliminar(function(dato) {
    return dato === "A";
}), null);

verificar(lista, []);


// Caso 2: eliminar el único nodo
console.log("Eliminar el único nodo");

lista.agregarAlFinal("A");

assert.strictEqual(lista.eliminar(function(dato) {
    return dato === "A";
}), "A");

verificar(lista, []);


// Caso 3: eliminar la cabeza
console.log("Eliminar la cabeza");

lista.agregarAlFinal("A");
lista.agregarAlFinal("B");
lista.agregarAlFinal("C");

assert.strictEqual(lista.eliminar(function(dato) {
    return dato === "A";
}), "A");

verificar(lista, ["B", "C"]);


// Caso 4: eliminar la cola
console.log("Eliminar la cola");

assert.strictEqual(lista.eliminar(function(dato) {
    return dato === "C";
}), "C");

verificar(lista, ["B"]);


// Caso 5: eliminar un dato inexistente
console.log("Eliminar un dato inexistente");

assert.strictEqual(lista.eliminar(function(dato) {
    return dato === "X";
}), null);

verificar(lista, ["B"]);


// Caso 6: insertar después de la cola
console.log("Insertar después de la cola");

lista.insertarDespuesDe(function(dato) {
    return dato === "B";
}, "C");

verificar(lista, ["B", "C"]);