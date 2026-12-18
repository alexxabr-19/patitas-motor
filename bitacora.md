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
