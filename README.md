# Gestor de tareas - JavaScript

## Objetivo
Aplicación de consola que permite administrar tareas en memoria mediante funciones y métodos de arreglos de JavaScript.

## Requisitos
- Node.js 20 o superior.
- npm (se instala junto con Node.js).

## Estructura
- `src/tareas.js`: contiene las 11 funciones de negocio.
- `src/main.js`: ejecuta una demostración de las operaciones.
- `tests/tareas.test.js`: contiene pruebas automatizadas.
- `package.json`: configura el proyecto y sus comandos.

## Estados permitidos
- `pendiente`
- `en_progreso`
- `completada`

## Ejecución
Desde la carpeta raíz del proyecto, ejecutar:

```bash
npm start
```

## Pruebas
Para ejecutar las pruebas automatizadas:

```bash
npm test
```

## Decisiones de diseño
- Las funciones de modificación devuelven arreglos nuevos.
- Se utiliza `filter`, `find`, `map`, `reduce`, `some`, `every` y `sort` según el requisito.
- Se valida que el título no esté vacío y que los estados pertenezcan a los permitidos.
- `sort()` se aplica sobre una copia para conservar el arreglo original.
# Analizador-de-datos-clase-MARTES
# Analizador-de-datos-clase-MARTES
# Analizador-de-datos-clase-MARTES
# gestor-tareas-Clase-Martes
# gestor-tareas-Clase-Martes
# gestor-tareas-Clase-Martes
# gestor-tareas-Clase-Martes
