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