const {
    catalogo,
    listarCatalogo,
    contarServicios,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete
} = require("./src/dominio/catalogo.js");

const {
    simularManana,
    mostrarReporte,
    mostrarHistoriales
} = require("./src/simulacion.js");

console.log("PATITAS MOTOR v1.0");

console.log("\n1. CATÁLOGO DE SERVICIOS");

listarCatalogo(catalogo, 0);
console.log("Total de servicios:", contarServicios(catalogo));
console.log("Profundidad:", profundidad(catalogo));

console.log("\n2. SIMULACIÓN DE LA MAÑANA");

const resultado = simularManana();
mostrarReporte(resultado);

console.log("\n3. CORRECCIÓN CON DESHACER Y REHACER");

for (const mensaje of resultado.correcciones) {
    console.log(mensaje);
}

console.log("\n4. HISTORIALES FINALES");

mostrarHistoriales(resultado.registro);

console.log("\n5. BÚSQUEDA DE SERVICIOS Y PAQUETES");

const servicio = buscarServicio(catalogo, "Gata");
const ruta = rutaDeServicio(catalogo, "Gata");
const cirugias = catalogo.subcategorias[1];

console.log("Servicio:", servicio.nombre);
console.log("Precio: $" + servicio.precio.toLocaleString("es-CO"));
console.log("Ruta:", ruta.join(" > "));

console.log("Paquete de Cirugías: $" +
    precioPaquete(cirugias).toLocaleString("es-CO"));