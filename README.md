# Patitas Motor v0.1
Motor de gestión de historiales clínicos para la clínica veterinaria Patitas, desarrollado en JavaScript con Node.js.
Permite registrar, recorrer, buscar, insertar y eliminar atenciones clínicas mediante listas enlazadas.

## Estructuras

- Nodo: almacena una atención y la referencia al siguiente nodo.
- ListaEnlazada: administra los nodos mediante cabeza, cola y tamaño.
- RegistroClinico: administra una lista enlazada por mascota utilizando un objeto.

## Ejecución

Para generar el reporte de historiales clínicos, ejecutar:

```bash
node src/reporte.js
```