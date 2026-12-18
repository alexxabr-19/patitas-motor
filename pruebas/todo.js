const assert = require("assert");

const Nodo = require("../src/estructuras/Nodo.js");
const ListaEnlazada = require("../src/estructuras/ListaEnlazada.js");
const Cola = require("../src/estructuras/Cola.js");
const Pila = require("../src/estructuras/Pila.js");

const RegistroClinico = require("../src/dominio/RegistroClinico.js");
const Recepcion = require("../src/dominio/Recepcion.js");
const Editor = require("../src/dominio/Editor.js");

const {
    catalogo,
    contarServicios,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete
} = require("../src/dominio/catalogo.js");

const { simularManana } = require("../src/simulacion.js");

function probar(nombre, prueba) {
    try {
        prueba();
        console.log(nombre + ": OK");
    } catch (error) {
        console.log(nombre + ": FALLA");
        console.log(error.message);
        process.exitCode = 1;
    }
}

console.log("PRUEBAS FINALES - PATITAS v1.0");

probar("Nodo", function() {
    const a = new Nodo("A");
    const b = new Nodo("B");

    a.siguiente = b;

    assert.strictEqual(a.dato, "A");
    assert.strictEqual(a.siguiente, b);
    assert.strictEqual(b.siguiente, null);
});

probar("ListaEnlazada", function() {
    const lista = new ListaEnlazada();

    assert.strictEqual(lista.estaVacia(), true);

    lista.agregarAlFinal("A");
    lista.agregarAlInicio("B");

    assert.deepStrictEqual(lista.aArreglo(), ["B", "A"]);
    assert.strictEqual(lista.obtenerTamanio(), 2);
    assert.strictEqual(lista.tamanioRecursivo(), 2);

    assert.strictEqual(lista.eliminar(function(dato) {
        return dato === "X";
    }), null);

    assert.deepStrictEqual(lista.aArreglo(), ["B", "A"]);
});

probar("Cola FIFO", function() {
    const cola = new Cola();

    cola.encolar("A");
    cola.encolar("B");

    assert.strictEqual(cola.verFrente(), "A");
    assert.strictEqual(cola.desencolar(), "A");
    assert.strictEqual(cola.desencolar(), "B");
    assert.strictEqual(cola.desencolar(), null);
    assert.strictEqual(cola.frente, null);
    assert.strictEqual(cola.final, null);
});

probar("Pila LIFO", function() {
    const pila = new Pila();

    pila.apilar("A");
    pila.apilar("B");

    assert.strictEqual(pila.verTope(), "B");
    assert.strictEqual(pila.desapilar(), "B");
    assert.strictEqual(pila.desapilar(), "A");
    assert.strictEqual(pila.desapilar(), null);
    assert.strictEqual(pila.estaVacia(), true);
});

const atencion = {
    fecha: "12/12",
    motivo: "Consulta",
    veterinario: "Dra. Ríos",
    costo: 50000
};

probar("RegistroClinico", function() {
    const registro = new RegistroClinico();

    assert.strictEqual(registro.historiales["Lola"], undefined);

    registro.registrarAtencion("Lola", atencion);

    assert.deepStrictEqual(
        registro.historiales["Lola"].aArreglo(),
        [atencion]
    );
});

probar("Recepcion con prioridad", function() {
    const recepcion = new Recepcion();

    const general = { mascota: "Toby", tipo: "General" };
    const urgencia = { mascota: "Luna", tipo: "Urgencia" };

    recepcion.registrarLlegada(general);
    recepcion.registrarLlegada(urgencia);

    assert.strictEqual(recepcion.llamarSiguiente(), urgencia);
    assert.strictEqual(recepcion.llamarSiguiente(), general);
    assert.strictEqual(recepcion.llamarSiguiente(), null);
});

probar("Editor", function() {
    const registro = new RegistroClinico();
    const editor = new Editor(registro);

    editor.deshacer();
    editor.rehacer();

    editor.agregar("Lola", atencion);
    editor.deshacer();

    assert.deepStrictEqual(
        registro.historiales["Lola"].aArreglo(),
        []
    );

    editor.rehacer();

    assert.deepStrictEqual(
        registro.historiales["Lola"].aArreglo(),
        [atencion]
    );
});

probar("Catalogo recursivo", function() {
    assert.strictEqual(contarServicios(catalogo), 10);
    assert.strictEqual(profundidad(catalogo), 4);

    assert.deepStrictEqual(
        rutaDeServicio(catalogo, "Gata"),
        ["Patitas", "Cirugías", "Esterilización", "Gata"]
    );

    assert.strictEqual(buscarServicio(catalogo, "Peluquería"), null);
    assert.strictEqual(precioPaquete(catalogo.subcategorias[1]), 702000);
});

probar("Simulacion integrada", function() {
    const resultado = simularManana();

    assert.strictEqual(resultado.reporteAtenciones.length, 7);

    assert.strictEqual(
        resultado.registro.historiales["Toby"].obtenerTamanio(),
        1
    );

    assert.strictEqual(
        resultado.registro.historiales["Luna"].obtenerTamanio(),
        1
    );

    assert.strictEqual(resultado.promedioUrgencias.toFixed(2), "8.33");
    assert.strictEqual(resultado.promedioGenerales.toFixed(2), "58.75");
});