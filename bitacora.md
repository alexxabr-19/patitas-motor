# Bitácora - Patitas Motor

## Día 1 - MiniReto 1

### Diagrama inicial
cabeza → [Vacunación] → [Control de peso] → [Limpieza dental] → null

### Enlace perdido
cabeza → [Vacunación] → null

          [Control de peso] → [Limpieza dental] → null

### Explicación
Al asignar null a la propiedad siguiente del primer nodo, se pierde la conexión con el segundo nodo. El recorrido solamente muestra la primera atención porque el ciclo while termina cuando actual es null.
Los demás nodos siguen existiendo, pero no se pueden alcanzar desde cabeza.

### Aprendizaje
Aprendí a crear nodos, enlazarlos mediante referencias, recorrer una cadena sin utilizar arreglos y calcular el costo total de un historial clínico.


## Día 1 - MiniReto 2

### Diagramas previos

#### 1. Agregar al final de una lista vacía

Antes:   null
Después: [N] → null

Cabeza y cola apuntan a N.
Tamaño: 1.

#### 2. Agregar al final de una lista con un nodo

Antes:   [A] → null
Después: [A] → [N] → null

Cabeza permanece en A y cola pasa a N.
Tamaño: 2.

#### 3. Agregar al final de una lista con varios nodos

Antes:   [A] → [B] → [C] → null
Después: [A] → [B] → [C] → [N] → null

Cabeza permanece en A y cola pasa a N.
Tamaño: 4.

#### 4. Agregar al inicio de una lista vacía

Antes:   null
Después: [N] → null

Cabeza y cola apuntan a N.
Tamaño: 1.

#### 5. Agregar al inicio de una lista con un nodo

Antes:   [A] → null
Después: [N] → [A] → null

Cabeza pasa a N y cola permanece en A.
Tamaño: 2.

#### 6. Agregar al inicio de una lista con varios nodos

Antes:   [A] → [B] → [C] → null
Después: [N] → [A] → [B] → [C] → null

Cabeza pasa a N y cola permanece en C.
Tamaño: 4.


### Análisis de complejidad

| Método | Complejidad | Justificación |
|---|---|---|
| agregarAlFinal | O(1) | Accede directamente a la cola sin recorrer la lista. |
| agregarAlInicio | O(1) | Accede directamente a la cabeza sin recorrer la lista. |
| recorrer | O(n) | Visita todos los nodos si el callback es O(1). |
| aArreglo | O(n) | Recorre todos los nodos para guardar sus datos. |
| estaVacia | O(1) | Consulta directamente el tamaño. |
| obtenerTamanio | O(1) | Devuelve el tamaño almacenado. |

### Resultados de las pruebas
Los seis casos de inserción y los dos estados iniciales de lista vacía fueron verificados correctamente.


## Día 1 - MiniReto 3

### Diagramas de eliminación

#### Eliminar la cabeza

Antes:   [A] → [B] → [C] → null
Después: [B] → [C] → null

Cabeza pasa a B.
Cola permanece en C.
Tamaño disminuye de 3 a 2.

#### Eliminar un nodo intermedio

Antes:   [A] → [B] → [C] → null
Después: [A] → [C] → null

A apunta directamente a C.
Cabeza y cola permanecen iguales.
Tamaño disminuye de 3 a 2.

#### Eliminar la cola

Antes:   [A] → [B] → [C] → null
Después: [A] → [B] → null

Cola pasa a B.
El siguiente de B pasa a null.
Tamaño disminuye de 3 a 2.

### Análisis de complejidad
| Método | Complejidad en el peor caso | Justificación |
|---|---|---|
| buscar | O(n) | Puede recorrer toda la lista para encontrar un dato. |
| insertarDespuesDe | O(n) | Debe recorrer la lista para encontrar el nodo antes de insertar. |
| eliminar | O(n) | Debe encontrar el nodo y actualizar las referencias. |

### ¿Por qué eliminar la cola requiere recorrer la lista?
En una lista simplemente enlazada, cada nodo solo tiene una referencia al siguiente, no al anterior.
Aunque conocemos directamente la cola, necesitamos encontrar el nodo anterior a ella para convertirlo en la nueva cola y asignar null a su propiedad siguiente.
Por eso, debemos recorrer la lista desde la cabeza hasta encontrar ese nodo. La complejidad es O(n).


## Día 1 - MiniReto 4

### Comparación entre lista enlazada y arreglo

| Operación | ListaEnlazada | Arreglo |
|---|---|---|
| Agregar al final | O(1) | O(1) amortizado |
| Agregar al inicio | O(1) | O(n) |
| Acceder a la atención número k | O(n) | O(1) |
| Buscar | O(n) | O(n) |
| Eliminar la primera | O(1) | O(n) |


## Día 2 - MiniReto 5

### Después de encolar a Lola, Toby y Mía

frente → [Lola] → [Toby] → [Mía] → null
                             ↑
                            final

### Después de desencolar una vez

frente → [Toby] → [Mía] → null
                    ↑
                   final

Lola sale primero porque fue la primera en llegar.

### Comparación de rendimiento con 100.000 turnos

| Operación | Cola enlazada | Arreglo |
|---|---|---|
| Encolar (encolar / push) | 5.051 ms | 12.201 ms |
| Desencolar (desencolar / shift) | 1.454 ms | 14.600 s |

### Análisis de complejidad

| Operación | Cola enlazada | Arreglo |
|---|---|---|
| Encolar | O(1) | O(1) amortizado |
| Desencolar | O(1) | O(n) |
| Ver frente | O(1) | O(1) |
| Verificar si está vacía | O(1) | O(1) |
| Consultar tamaño | O(1) | O(1) |

### Explicación

La cola enlazada permite encolar y desencolar en tiempo constante porque utiliza referencias directas al frente y al final.
En cambio, shift() elimina el primer elemento de un arreglo y requiere reajustar los elementos restantes.
Desencolar n elementos en la cola enlazada tiene una complejidad O(n), mientras que eliminarlos mediante shift() tiene una complejidad O(n²) en el análisis convencional.
Los tiempos obtenidos corresponden a una ejecución de la prueba y pueden variar entre equipos y ejecuciones.


## Día 2 - MiniReto 6

### Cálculo manual

Cada atención dura 20 minutos y existe un solo consultorio.

| Mascota | Tipo | Llegada | Inicio de atención | Espera (min) |
|---|---|---|---|---|
| Toby | General | 08:00 | 08:00 | 0 |
| Luna | Urgencia | 08:10 | 08:20 | 10 |
| Kira | Urgencia | 08:25 | 08:40 | 15 |
| Rocky | Urgencia | 09:00 | 09:00 | 0 |
| Max | General | 08:05 | 09:20 | 75 |
| Simón | General | 08:20 | 09:40 | 80 |
| Nala | General | 08:40 | 10:00 | 80 |

### Promedios de espera

Urgencias: (10 + 15 + 0) / 3 = 8.33 minutos.
Generales: (0 + 75 + 80 + 80) / 4 = 58.75 minutos.


## Día 2 - MiniReto 7

### Elección de la estructura

Se implementó la pila con nodos porque permite reutilizar la clase Nodo y realizar todas sus operaciones en O(1), sin recorrer la estructura.

### Traza de las acciones

Las pilas se muestran desde el tope hasta la base.

| Paso | Acción | Historial | Pila deshacer | Pila rehacer |
|---|---|---|---|---|
| 1 | Agregar A | A | Agregar A | Vacía |
| 2 | Agregar B | A, B | Agregar B, Agregar A | Vacía |
| 3 | Eliminar A | B | Eliminar A, Agregar B, Agregar A | Vacía |
| 4 | Deshacer | A, B | Agregar B, Agregar A | Eliminar A |
| 5 | Deshacer | A | Agregar A | Agregar B, Eliminar A |
| 6 | Rehacer | A, B | Agregar B, Agregar A | Eliminar A |
| 7 | Agregar C | A, B, C | Agregar C, Agregar B, Agregar A | Vacía |
| 8 | Rehacer | A, B, C | Agregar C, Agregar B, Agregar A | Vacía |

Al agregar C, la pila de rehacer se vacía. Por eso, el último intento de rehacer no modifica el historial.


## Día 2 - MiniReto 8

### Tabla de estructuras

| Estructura | Principio | Uso en Patitas | Complejidad de operaciones principales |
|---|---|---|---|
| ListaEnlazada | Secuencial | Gestionar los historiales clínicos. | Agregar al inicio y al final: O(1). Buscar, recorrer, insertar después y eliminar: O(n) en el peor caso. |
| Cola | FIFO | Gestionar los turnos de urgencias y consultas generales. | Encolar, desencolar, ver frente, consultar tamaño y verificar si está vacía: O(1). |
| Pila | LIFO | Almacenar acciones para deshacer y rehacer. | Apilar, desapilar, ver tope, consultar tamaño y verificar si está vacía: O(1). |


## Día 3 - MiniReto 9

### Diseño de las funciones

| Función | Caso base | Reducción | Combinación |
|---|---|---|---|
| contarServicios | Si no hay subcategorías, devolver la cantidad de servicios propios. | Contar los servicios de cada subcategoría. | Sumar los servicios propios y los de las subcategorías. |
| listarCatalogo | Si no hay subcategorías, mostrar únicamente la categoría y sus servicios. | Listar cada subcategoría aumentando el nivel en uno. | Mostrar la categoría y sus servicios, seguidos de sus subcategorías. |
| profundidad | Si no hay subcategorías, devolver 1. | Calcular la profundidad de cada subcategoría. | Sumar 1 a la mayor profundidad encontrada. |

### Traza de contarServicios sobre Cirugías

contarServicios(Cirugías)
    total = 0

    contarServicios(Esterilización)
        total = 2
        retorna 2

    total = 0 + 2 = 2

    contarServicios(Limpieza dental)
        total = 1
        retorna 1

    total = 2 + 1 = 3

    retorna 3

La categoría Cirugías no tiene servicios propios. La función recorre sus dos subcategorías, recibe sus resultados y los suma, obteniendo un total de 3 servicios.


## Día 3 - MiniReto 10:

### Error: aplicar el descuento en cada llamada recursiva

Si aplicamos el 10 % de descuento en cada llamada, el paquete de Cirugías se calcularía incorrectamente:

- Esterilización: (280.000 + 350.000) × 0.9 = 567.000.
- Limpieza dental: 150.000 × 0.9 = 135.000.
- Cirugías: (567.000 + 135.000) × 0.9 = 631.800.

El resultado es incorrecto porque el descuento se aplica dos veces.

Cálculo correcto:

- Total: 280.000 + 350.000 + 150.000 = 780.000.
- Total con descuento: 780.000 × 0.9 = 702.000.

Para evitar este error, se utiliza una función recursiva que suma los precios y otra función que aplica el descuento una sola vez al resultado final.


## Día 3 - MiniReto 11

### Impresión inversa

La función imprimirAlReves realiza la llamada recursiva antes de imprimir el dato. Cuando llega a null, las llamadas pendientes terminan en orden inverso, permitiendo imprimir desde el último nodo hasta el primero sin utilizar arreglos ni pilas explícitas.

### Prueba con 100.000 nodos

Tamaño almacenado: 100000

Resultado: RangeError: Maximum call stack size exceeded.

El error ocurre porque cada llamada recursiva ocupa espacio en la pila de llamadas. Al recorrer una lista tan grande, se supera el límite de memoria disponible para la pila.

La complejidad espacial de la recursión es O(n).

### Comparación de complejidades en el peor caso

| Operación | Tiempo iterativo | Memoria auxiliar iterativa | Tiempo recursivo | Memoria auxiliar recursiva |
|---|---|---|---|---|
| Contar nodos mediante recorrido | O(n) | O(1) | O(n) | O(n) |
| Calcular costo total | O(n) | O(1) | O(n) | O(n) |
| Buscar | O(n) | O(1) | O(n) | O(n) |
| Imprimir al revés | O(n) | O(n) | O(n) | O(n) |

La versión iterativa de impresión inversa utiliza un arreglo auxiliar.

### Decisión final

- Tamaño: utilizar obtenerTamanio(), porque consulta el tamaño almacenado en O(1), sin recorrer la lista.
- Costo total: utilizar la versión iterativa porque requiere menos memoria.
- Búsqueda: utilizar la versión iterativa para evitar desbordamientos de pila.
- Impresión inversa: utilizar la versión iterativa con arreglo para manejar historiales grandes sin superar el límite de la pila de llamadas.


## Día 3 - MiniReto 12

### Resumen final

| MiniReto | Qué construí | Estructura elegida y motivo |
|---|---|---|
| 1 | Nodos enlazados manualmente. | Nodo, para conectar atenciones mediante referencias. |
| 2 | Inserción y recorrido del historial. | Lista enlazada con cabeza y cola, para insertar en O(1). |
| 3 | Búsqueda, inserción y eliminación. | Lista enlazada, para modificar conexiones sin perder el historial. |
| 4 | Registro clínico y reporte v0.1. | Objeto con listas enlazadas, para organizar los historiales por mascota. |
| 5 | Cola de turnos. | Cola FIFO, para respetar el orden de llegada. |
| 6 | Recepción con urgencias. | Dos colas, para atender urgencias antes de consultas generales. |
| 7 | Deshacer y rehacer. | Dos pilas LIFO, para revertir y restaurar las acciones más recientes. |
| 8 | Simulación integrada v0.2. | Combinación de listas, colas y pilas para gestionar las atenciones. |
| 9 | Catálogo de servicios anidado. | Objetos anidados y recursión, para recorrer diferentes niveles. |
| 10 | Búsquedas, rutas y paquetes. | Recursión, para combinar resultados de distintas subcategorías. |
| 11 | Operaciones recursivas del historial. | Recursión sobre nodos, para comparar sus resultados y consumo de memoria con las versiones iterativas. |
| 12 | Motor Patitas v1.0. | Integración de todas las estructuras, demostración y pruebas finales. |