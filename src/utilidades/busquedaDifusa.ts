/**
 * Calcula la distancia de Levenshtein entre dos cadenas.
 *
 * La distancia de Levenshtein es el número mínimo de operaciones (inserciones,
 * eliminaciones o sustituciones) necesarias para transformar una cadena en otra.
 *
 * @param cadenaA - Texto base.
 * @param cadenaB - Texto a comparar.
 * @returns Número de operaciones mínimo para convertir `cadenaA` en `cadenaB`.
 */
const calcularDistanciaLevenshtein = (cadenaA: string, cadenaB: string): number => {
  const filaAnterior = Array.from({ length: cadenaB.length + 1 }, (_, indice) => indice);

  for (let indiceA = 1; indiceA <= cadenaA.length; indiceA++) {
    const filaActual = [indiceA];
    for (let indiceB = 1; indiceB <= cadenaB.length; indiceB++) {
      const costo = cadenaA[indiceA - 1] === cadenaB[indiceB - 1] ? 0 : 1;
      filaActual.push(Math.min(
        filaAnterior[indiceB] + 1,
        filaActual[indiceB - 1] + 1,
        filaAnterior[indiceB - 1] + costo,
      ))
    }
    filaAnterior.splice(0, filaAnterior.length, ...filaActual);
  }

  return filaAnterior[cadenaB.length];
}

/**
 * Comprueba si una consulta coincide con un nombre de forma difusa.
 *
 * Primero intenta una coincidencia exacta o por contenido. Si no se encuentra,
 * utiliza la distancia de Levenshtein sobre ventanas del nombre para permitir
 * pequeñas diferencias (errores tipográficos).
 *
 * @param consulta - Texto que se busca.
 * @param nombre - Texto en el cual buscar.
 * @returns `true` si hay coincidencia exacta, parcial o difusa; `false` en caso contrario.
 */
const coincideDifuso = (consulta: string, nombre: string): boolean => {
  const consultaMinusculas = consulta.toLowerCase().trim();
  const nombreMinusculas = nombre.toLowerCase();

  if (nombreMinusculas.includes(consultaMinusculas)) return true;

  const distanciaMaxima = consultaMinusculas.length > 4 ? 2 : 1;
  for (let inicio = 0; inicio <= nombreMinusculas.length - consultaMinusculas.length; inicio++) {
    const ventana = nombreMinusculas.slice(inicio, inicio + consultaMinusculas.length);
    if (calcularDistanciaLevenshtein(consultaMinusculas, ventana) <= distanciaMaxima) return true;
  }
  return false;
}

/**
 * Filtra un arreglo de nombres aplicando coincidencia difusa.
 *
 * El resultado se ordena por prioridad:
 * 1) coincidencias exactas
 * 2) nombres que comienzan con la consulta
 * 3) nombres que contienen la consulta
 * 4) coincidencias difusas (errores tipográficos leves)
 *
 * @param consulta - Texto de búsqueda.
 * @param nombres - Lista de nombres a filtrar.
 * @returns Lista de nombres que coinciden con la consulta (ordenada por prioridad).
 */
export const filtrarDifuso = (consulta: string, nombres: string[]): string[] => {
  const consultaMinusculas = consulta.toLowerCase().trim();
  if (!consultaMinusculas) return [];

  const exactos: string[] = [];
  const prefijos: string[] = [];
  const contiene: string[] = [];
  const difusos: string[] = [];

  for (const nombre of nombres) {
    const nombreMin = nombre.toLowerCase();
    if (nombreMin === consultaMinusculas) exactos.push(nombre);
    else if (nombreMin.startsWith(consultaMinusculas)) prefijos.push(nombre);
    else if (nombreMin.includes(consultaMinusculas)) contiene.push(nombre);
    else if (coincideDifuso(consultaMinusculas, nombreMin)) difusos.push(nombre);
  }

  return [...exactos, ...prefijos, ...contiene, ...difusos];
}
