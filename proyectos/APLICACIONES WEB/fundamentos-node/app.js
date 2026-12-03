// ===============================================
//  Registro académico de estudiantes - Node.js
//  Ejecutar en la terminal con:  node app.js
// ===============================================

// Módulo nativo de Node para leer datos desde la terminal
const readline = require('readline');

// ----- Constantes (no cambian) -----
const NOTA_MINIMA = 0;
const NOTA_MAXIMA = 10;
const NOTA_APROBACION = 7;   // promedio >= 7 -> Aprobado
const NOTA_SUPLETORIO = 5;   // promedio >= 5 -> Supletorio

// ----- Lectura de la terminal -----
const rl = readline.createInterface({ input: process.stdin });
const lineas = rl[Symbol.asyncIterator]();

// Función flecha: muestra una pregunta y espera la respuesta
const preguntar = async (texto) => {
  process.stdout.write(texto);
  const { value, done } = await lineas.next();
  return done ? '' : value.trim();
};

// ----- Funciones tradicionales -----

// Calcula el promedio de tres calificaciones (operadores aritméticos)
function calcularPromedio(nota1, nota2, nota3) {
  const suma = nota1 + nota2 + nota3;
  return suma / 3;
}

// Determina el estado académico (estructuras condicionales)
function determinarEstado(promedio) {
  if (promedio >= NOTA_APROBACION) {
    return 'APROBADO';
  } else if (promedio >= NOTA_SUPLETORIO) {
    return 'SUPLETORIO';
  } else {
    return 'REPROBADO';
  }
}

// ----- Funciones flecha -----

// Verifica que la nota sea un número entre 0 y 10 (operadores de comparación)
const esNotaValida = (nota) => !isNaN(nota) && nota >= NOTA_MINIMA && nota <= NOTA_MAXIMA;

// Formatea un número con dos decimales
const formatear = (numero) => numero.toFixed(2);

// Pide una nota y repite hasta que sea válida
const pedirNota = async (numero) => {
  let nota = parseFloat((await preguntar(`  Calificación ${numero} (0-10): `)).replace(',', '.'));
  while (!esNotaValida(nota)) {
    console.log('  ⚠ Nota inválida. Debe ser un número entre 0 y 10.');
    nota = parseFloat((await preguntar(`  Calificación ${numero} (0-10): `)).replace(',', '.'));
  }
  return nota;
};

// ----- Programa principal -----
async function main() {
  console.log('==============================================');
  console.log('      REGISTRO ACADÉMICO DE ESTUDIANTES');
  console.log('==============================================');

  // Cantidad de estudiantes a registrar
  let cantidad = parseInt(await preguntar('¿Cuántos estudiantes desea registrar? '));
  while (isNaN(cantidad) || cantidad < 1) {
    console.log('⚠ Ingrese un número entero mayor a 0.');
    cantidad = parseInt(await preguntar('¿Cuántos estudiantes desea registrar? '));
  }

  // Arreglo donde se registra la información de los estudiantes
  const estudiantes = [];

  for (let i = 1; i <= cantidad; i++) {
    console.log(`\n--- Estudiante ${i} de ${cantidad} ---`);

    let nombre = await preguntar('  Nombre: ');
    while (nombre === '') {
      console.log('  ⚠ El nombre no puede estar vacío.');
      nombre = await preguntar('  Nombre: ');
    }

    const nota1 = await pedirNota(1);
    const nota2 = await pedirNota(2);
    const nota3 = await pedirNota(3);

    const promedio = calcularPromedio(nota1, nota2, nota3);
    const estado = determinarEstado(promedio);

    // Registro del estudiante como objeto
    estudiantes.push({ nombre, notas: [nota1, nota2, nota3], promedio, estado });
  }

  // ----- Visualización de resultados -----
  console.log('\n==============================================');
  console.log('                 RESULTADOS');
  console.log('==============================================');

  for (const est of estudiantes) {
    console.log(`\nEstudiante : ${est.nombre}`);
    console.log(`Notas      : ${est.notas.join(' | ')}`);
    console.log(`Promedio   : ${formatear(est.promedio)}`);
    console.log(`Estado     : ${est.estado}`);
  }

  // Resumen general (funciones flecha con filter)
  const aprobados = estudiantes.filter((e) => e.estado === 'APROBADO').length;
  const supletorio = estudiantes.filter((e) => e.estado === 'SUPLETORIO').length;
  const reprobados = estudiantes.filter((e) => e.estado === 'REPROBADO').length;

  let sumaPromedios = 0;
  for (const est of estudiantes) {
    sumaPromedios += est.promedio;
  }
  const promedioGeneral = sumaPromedios / estudiantes.length;

  console.log('\n----------------------------------------------');
  console.log(`Total de estudiantes : ${estudiantes.length}`);
  console.log(`Aprobados            : ${aprobados}`);
  console.log(`Supletorio           : ${supletorio}`);
  console.log(`Reprobados           : ${reprobados}`);
  console.log(`Promedio del curso   : ${formatear(promedioGeneral)}`);
  console.log('----------------------------------------------');

  rl.close();
}

main();
