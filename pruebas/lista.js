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