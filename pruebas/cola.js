const Cola = require("../src/Cola.js");
const assert = require("assert");

const cola = new Cola();

const turnos = [
    {
        mascota: "Lola",
        tutor: "Ana",
        horaLlegada: "08:00",
        motivo: "Vacunación"
    },
    {
        mascota: "Toby",
        tutor: "Carlos",
        horaLlegada: "08:10",
        motivo: "Consulta"
    },
    {
        mascota: "Mía",
        tutor: "Laura",
        horaLlegada: "08:20",
        motivo: "Control"
    },
    {
        mascota: "Max",
        tutor: "Daniel",
        horaLlegada: "08:30",
        motivo: "Desparasitación"
    },
    {
        mascota: "Luna",
        tutor: "Sofía",
        horaLlegada: "08:40",
        motivo: "Vacunación"
    }
];

for (const turno of turnos) {
    cola.encolar(turno);
}

assert.strictEqual(cola.tamanio(), 5);
assert.strictEqual(cola.estaVacia(), false);

console.log("Turnos en espera:", cola.tamanio());

// Consultar el siguiente sin retirarlo
console.log("Siguiente turno:", cola.verFrente().mascota);

assert.strictEqual(cola.verFrente(), turnos[0]);
assert.strictEqual(cola.tamanio(), 5);

console.log("\nOrden de atención:");

for (const turno of turnos) {
    const atendido = cola.desencolar();

    assert.strictEqual(atendido, turno);

    console.log(atendido.mascota);
}

assert.strictEqual(cola.desencolar(), null);
assert.strictEqual(cola.verFrente(), null);
assert.strictEqual(cola.frente, null);
assert.strictEqual(cola.final, null);
assert.strictEqual(cola.tamanio(), 0);
assert.strictEqual(cola.estaVacia(), true);

console.log("\nOK: cola vacía correctamente");

console.log("\nCOMPARACIÓN DE RENDIMIENTO");

const cantidadTurnos = 100000;
const datosPrueba = [];

for (let i = 0; i < cantidadTurnos; i++) {
    datosPrueba.push({
        mascota: "Mascota " + (i + 1),
        tutor: "Tutor " + (i + 1),
        horaLlegada: "08:00",
        motivo: "Consulta"
    });
}

const colaPrueba = new Cola();

console.time("Cola - Encolar");

for (const turno of datosPrueba) {
    colaPrueba.encolar(turno);
}

console.timeEnd("Cola - Encolar");


console.time("Cola - Desencolar");

for (let i = 0; i < cantidadTurnos; i++) {
    colaPrueba.desencolar();
}

console.timeEnd("Cola - Desencolar");

const arreglo = [];

console.time("Arreglo - Push");

for (const turno of datosPrueba) {
    arreglo.push(turno);
}

console.timeEnd("Arreglo - Push");


console.time("Arreglo - Shift");

for (let i = 0; i < cantidadTurnos; i++) {
    arreglo.shift();
}

console.timeEnd("Arreglo - Shift");