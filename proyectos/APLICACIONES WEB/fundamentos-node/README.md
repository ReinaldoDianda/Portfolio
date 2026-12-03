# Introducción a Node.js — Registro académico de estudiantes

Aplicación de consola en Node.js que registra estudiantes, calcula el promedio de tres
calificaciones y determina su estado académico.

## Ver el deber en la web

Abrir **https://reinaldodianda.com/proyectos/APLICACIONES%20WEB/fundamentos-node/**.
La página simula una terminal: escribir `node app.js` y presionar Enter, o usar el botón
`node app.js`. Ejecuta el mismo `app.js` de esta carpeta (`cat app.js` muestra su código).

## Ejecutar con Node.js

```
node app.js
```

Requiere Node.js 12 o superior. No usa paquetes externos (solo el módulo nativo `readline`).

## Cómo cumple cada punto de la consigna

| Consigna | Dónde está en `app.js` |
|---|---|
| Variables con `let` y `const` | constantes `NOTA_MINIMA`, `NOTA_MAXIMA`, `NOTA_APROBACION`, `NOTA_SUPLETORIO`; `let cantidad`, `let nombre`, `let nota`, `let sumaPromedios` |
| Operadores aritméticos y de comparación | `nota1 + nota2 + nota3`, `suma / 3`, `>=`, `<=`, `<`, `===` |
| Funciones tradicionales y funciones flecha | `calcularPromedio`, `determinarEstado`, `main` / `preguntar`, `esNotaValida`, `formatear`, `pedirNota` |
| Registro de información de estudiantes | arreglo `estudiantes` con objetos `{ nombre, notas, promedio, estado }` |
| Promedio de tres calificaciones con funciones | `calcularPromedio(nota1, nota2, nota3)` |
| Condicionales para el estado académico | `determinarEstado`: APROBADO (≥ 7), SUPLETORIO (≥ 5), REPROBADO |
| Resultados con `console.log()` | detalle por estudiante y resumen del curso |
| Ejecución con `node app.js` | ver arriba |

## Archivos

- `app.js` — el programa en Node.js.
- `index.html` — terminal simulada en el navegador que ejecuta `app.js`.
