const RegistroClinico = require("../src/RegistroClinico.js");
const Editor = require("../src/Editor.js");
const assert = require("assert");

const registro = new RegistroClinico();
const editor = new Editor(registro);

const A = {
    fecha: "01/06",
    motivo: "A",
    veterinario: "Dra. Ríos",
    costo: 50000
};

const B = {
    fecha: "02/06",
    motivo: "B",
    veterinario: "Dr. Gómez",
    costo: 80000
};

const C = {
    fecha: "03/06",
    motivo: "C",
    veterinario: "Dra. Ríos",
    costo: 60000
};

function mostrarPila(pila) {
    const acciones = [];
    let actual = pila.tope;

    while (actual !== null) {
        acciones.push(actual.dato.tipo + " " + actual.dato.atencion.motivo);
        actual = actual.siguiente;
    }

    return acciones;
}

function verificar(paso, esperado) {
    const historial = registro.historiales["Lola"].aArreglo();

    assert.deepStrictEqual(historial, esperado);

    console.log("\n" + paso);

    console.log("Historial:", historial.map(function(atencion) {
        return atencion.motivo;
    }));

    console.log("Deshacer:", mostrarPila(editor.pilaDeshacer));
    console.log("Rehacer:", mostrarPila(editor.pilaRehacer));
}

// Comprobar que las pilas vacías no producen errores
editor.deshacer();
editor.rehacer();

// Paso 1
editor.agregar("Lola", A);
verificar("Agregar A", [A]);

// Paso 2
editor.agregar("Lola", B);
verificar("Agregar B", [A, B]);

// Paso 3
editor.eliminar("Lola", function(atencion) {
    return atencion.motivo === "A";
});
verificar("Eliminar A", [B]);

// Paso 4
editor.deshacer();
verificar("Deshacer", [A, B]);

// Paso 5
editor.deshacer();
verificar("Deshacer", [A]);

// Paso 6
editor.rehacer();
verificar("Rehacer", [A, B]);

// Paso 7
editor.agregar("Lola", C);
verificar("Agregar C", [A, B, C]);

// Paso 8
editor.rehacer();
verificar("Rehacer", [A, B, C]);