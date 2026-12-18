# Patitas Motor

Motor de gestión para la clínica veterinaria Patitas, desarrollado en JavaScript con Node.js.

Permite administrar historiales clínicos, gestionar turnos con prioridad para urgencias, corregir registros mediante deshacer y rehacer, y consultar un catálogo jerárquico de servicios y paquetes.

## Estructuras implementadas

- Nodo: almacena un dato y la referencia al siguiente nodo.
- ListaEnlazada: administra los historiales clínicos de las mascotas.
- Cola: organiza los turnos de atención mediante FIFO.
- Pila: administra las acciones de deshacer y rehacer mediante LIFO.
- RegistroClinico: organiza los historiales por nombre de mascota.
- Recepcion: utiliza dos colas para priorizar las urgencias.
- Editor: utiliza dos pilas para revertir y restaurar acciones.
- Catálogo: organiza categorías, subcategorías y servicios mediante recursión.

## Ejecución

Se requiere tener Node.js instalado.

Para ejecutar la demostración completa:

```bash
node demo.js
```

Para ejecutar las pruebas finales:

```bash
node pruebas/todo.js
```

## Complejidades

| Estructura | Operaciones | Complejidad temporal |
|---|---|---|
| Nodo | Crear y enlazar | O(1) |
| ListaEnlazada | Agregar al inicio, agregar al final, consultar tamaño y verificar si está vacía | O(1) |
| ListaEnlazada | Recorrer, convertir a arreglo, buscar, insertar después y eliminar | O(n) en el peor caso |
| ListaEnlazada | Tamaño recursivo, costo total recursivo, búsqueda recursiva e impresión inversa | O(n) en el peor caso |
| Cola | Encolar, desencolar, ver frente, consultar tamaño y verificar si está vacía | O(1) |
| Pila | Apilar, desapilar, ver tope, consultar tamaño y verificar si está vacía | O(1) |
| RegistroClinico | Registrar atención | O(1) promedio |
| Recepcion | Registrar llegada y llamar al siguiente | O(1) |
| Editor | Agregar | O(1) promedio |
| Editor | Eliminar, deshacer y rehacer | O(n) en el peor caso |
| Catálogo | Contar servicios y calcular profundidad | O(c) |
| Catálogo | Listar, buscar y calcular precio de paquetes | O(n) de recorrido |
| Catálogo | Obtener rutas y servicios en rango | O(n²) en el peor caso por la copia de arreglos con concat |

n representa la cantidad de elementos recorridos y c la cantidad de categorías del catálogo. Las complejidades consideran condiciones de búsqueda O(1) y no incluyen el costo de mostrar los resultados en consola.