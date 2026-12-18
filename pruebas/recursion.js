const RegistroClinico = require("../src/RegistroClinico.js");
const ListaEnlazada = require("../src/ListaEnlazada.js");
const assert = require("assert");

const registro = new RegistroClinico();

// Lola

registro.registrarAtencion("Lola", {
    fecha: "02/02",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000
});

registro.registrarAtencion("Lola", {
    fecha: "15/03",
    motivo: "Control de peso",
    veterinario: "Dr. Gómez",
    costo: 40000
});

registro.registrarAtencion("Lola", {
    fecha: "20/05",
    motivo: "Limpieza dental",
    veterinario: "Dra. Ríos",
    costo: 150000
});

// Toby

registro.registrarAtencion("Toby", {
    fecha: "10/01",
    motivo: "Consulta por cojera",
    veterinario: "Dr. Gómez",
    costo: 60000
});

registro.registrarAtencion("Toby", {
    fecha: "12/01",
    motivo: "Radiografía de pata",
    veterinario: "Dr. Gómez",
    costo: 120000
});

registro.registrarAtencion("Toby", {
    fecha: "05/04",
    motivo: "Vacunación anual",
    veterinario: "Dra. Ríos",
    costo: 85000
});

// Mía

registro.registrarAtencion("Mía", {
    fecha: "18/02",
    motivo: "Esterilización",
    veterinario: "Dra. Ríos",
    costo: 280000
});

registro.registrarAtencion("Mía", {
    fecha: "25/02",
    motivo: "Control posquirúrgico",
    veterinario: "Dra. Ríos",
    costo: 0
});

// Comparación de métodos iterativos y recursivos

for (const mascota in registro.historiales) {
    const historial = registro.historiales[mascota];

    let tamanioIterativo = 0;
    let costoIterativo = 0;

    historial.recorrer(function(atencion) {
        tamanioIterativo++;
        costoIterativo += atencion.costo;
    });

    assert.strictEqual(
        historial.tamanioRecursivo(),
        tamanioIterativo
    );

    assert.strictEqual(
        historial.costoTotalRecursivo(),
        costoIterativo
    );

    const condicion = function(atencion) {
        return atencion.motivo === "Vacunación anual";
    };

    assert.strictEqual(
        historial.buscarRecursivo(condicion),
        historial.buscar(condicion)
    );

    console.log("\nMascota:", mascota);
    console.log("Tamaño: OK", historial.tamanioRecursivo());
    console.log("Costo total: OK", historial.costoTotalRecursivo());
    console.log("Búsqueda: OK", historial.buscarRecursivo(condicion));

    console.log("\nImpresión inversa con arreglo:");

    const atenciones = historial.aArreglo().reverse();

    for (const atencion of atenciones) {
        console.log(atencion);
    }

    console.log("\nImpresión inversa recursiva:");
    historial.imprimirAlReves();
}

// Prueba de desbordamiento

console.log("\nPRUEBA CON 100.000 ATENCIONES");

const listaGrande = new ListaEnlazada();

for (let i = 0; i < 100000; i++) {
    listaGrande.agregarAlFinal({
        fecha: "12/12",
        motivo: "Atención " + (i + 1),
        veterinario: "Dra. Ríos",
        costo: 50000
    });
}

console.log("Tamaño almacenado:", listaGrande.obtenerTamanio());

try {
    console.log("Tamaño recursivo:", listaGrande.tamanioRecursivo());
} catch (error) {
    console.log(error.name + ": " + error.message);
}