const catalogo = {
    nombre: "Patitas",
    servicios: [],
    subcategorias: [
        {
            nombre: "Consultas",
            servicios: [
                { nombre: "Consulta general", precio: 60000 },
                { nombre: "Consulta a domicilio", precio: 90000 }
            ],
            subcategorias: [
                {
                    nombre: "Especializada",
                    servicios: [
                        { nombre: "Dermatología", precio: 110000 },
                        { nombre: "Cardiología", precio: 130000 }
                    ],
                    subcategorias: [
                        {
                            nombre: "Oftalmología",
                            servicios: [
                                {
                                    nombre: "Consulta oftalmológica",
                                    precio: 120000
                                }
                            ],
                            subcategorias: []
                        }
                    ]
                }
            ]
        },
        {
            nombre: "Cirugías",
            servicios: [],
            subcategorias: [
                {
                    nombre: "Esterilización",
                    servicios: [
                        { nombre: "Gata", precio: 280000 },
                        { nombre: "Perra", precio: 350000 }
                    ],
                    subcategorias: []
                },
                {
                    nombre: "Limpieza dental",
                    servicios: [
                        { nombre: "Con anestesia", precio: 150000 }
                    ],
                    subcategorias: []
                }
            ]
        },
        {
            nombre: "Vacunas",
            servicios: [
                { nombre: "Rabia", precio: 45000 },
                { nombre: "Triple felina", precio: 85000 }
            ],
            subcategorias: []
        }
    ]
};

function contarServicios(categoria) {
    let total = categoria.servicios.length;

    for (const subcategoria of categoria.subcategorias) {
        total += contarServicios(subcategoria);
    }

    return total;
}

function listarCatalogo(categoria, nivel) {
    const sangria = " ".repeat(nivel * 2);

    console.log(sangria + categoria.nombre);

    for (const servicio of categoria.servicios) {
        console.log(
            sangria + "  - " + servicio.nombre +
            ": $" + servicio.precio.toLocaleString("es-CO")
        );
    }

    for (const subcategoria of categoria.subcategorias) {
        listarCatalogo(subcategoria, nivel + 1);
    }
}

function profundidad(categoria) {
    let mayor = 0;

    for (const subcategoria of categoria.subcategorias) {
        const niveles = profundidad(subcategoria);

        if (niveles > mayor) {
            mayor = niveles;
        }
    }

    return mayor + 1;
}

function buscarServicio(categoria, nombre) {
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return servicio;
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const encontrado = buscarServicio(subcategoria, nombre);

        if (encontrado !== null) {
            return encontrado;
        }
    }

    return null;
}

function rutaDeServicio(categoria, nombre) {
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return [categoria.nombre, servicio.nombre];
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const ruta = rutaDeServicio(subcategoria, nombre);

        if (ruta !== null) {
            return [categoria.nombre].concat(ruta);
        }
    }

    return null;
}

function sumarPrecios(categoria) {
    let total = 0;

    for (const servicio of categoria.servicios) {
        total += servicio.precio;
    }

    for (const subcategoria of categoria.subcategorias) {
        total += sumarPrecios(subcategoria);
    }

    return total;
}

function precioPaquete(categoria) {
    const total = sumarPrecios(categoria);

    return total * 0.9;
}

function serviciosEnRango(categoria, min, max) {
    let encontrados = [];

    for (const servicio of categoria.servicios) {
        if (servicio.precio >= min && servicio.precio <= max) {
            encontrados.push(servicio);
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        encontrados = encontrados.concat(
            serviciosEnRango(subcategoria, min, max)
        );
    }

    return encontrados;
}

// Pruebas del catálogo

if (require.main === module) {
    console.log("CATÁLOGO DE SERVICIOS");
    listarCatalogo(catalogo, 0);

    console.log("\nTotal de servicios:", contarServicios(catalogo));
    console.log("Profundidad:", profundidad(catalogo));

    console.log("\nBÚSQUEDA DE SERVICIOS");

    const nombres = [
        "Consulta general",
        "Consulta oftalmológica",
        "Gata",
        "Peluquería"
    ];

    for (const nombre of nombres) {
        console.log("\nServicio:", nombre);
        console.log("Resultado:", buscarServicio(catalogo, nombre));
        console.log("Ruta:", rutaDeServicio(catalogo, nombre));
    }

    console.log("\nPRECIO DE PAQUETES");

    const consultas = catalogo.subcategorias[0];
    const cirugias = catalogo.subcategorias[1];
    const oftalmologia = consultas.subcategorias[0].subcategorias[0];

    console.log("Consultas:", precioPaquete(consultas));
    console.log("Cirugías:", precioPaquete(cirugias));
    console.log("Oftalmología:", precioPaquete(oftalmologia));

    console.log("\nSERVICIOS ENTRE $80.000 Y $150.000");

    console.log(serviciosEnRango(catalogo, 80000, 150000));

    const catalogoOriginal = structuredClone(catalogo);

    catalogoOriginal.subcategorias[0].subcategorias[0].subcategorias = [];

    console.log("\nRango con el catálogo original:");
    console.log(serviciosEnRango(catalogoOriginal, 80000, 150000));

    console.log("\nRango sin coincidencias:");
    console.log(serviciosEnRango(catalogo, 1, 1000));

    console.log("\nCATEGORÍA VACÍA");

    const categoriaVacia = {
        nombre: "Vacía",
        servicios: [],
        subcategorias: []
    };

    console.log(buscarServicio(categoriaVacia, "Gata"));
    console.log(rutaDeServicio(categoriaVacia, "Gata"));
    console.log(precioPaquete(categoriaVacia));
    console.log(serviciosEnRango(categoriaVacia, 80000, 150000));
}

module.exports = {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
};