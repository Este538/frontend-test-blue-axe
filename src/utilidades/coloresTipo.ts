/**
 * Mapa de colores para los tipos de Pokémon.
 *
 * Las claves son los nombres de tipo en minúsculas y los valores son códigos
 * de color en formato hexadecimal.
 */
const COLORES_TIPO: Record<string, string> = {
  fire: '#ff6b35',
  water: '#3a9ad9',
  grass: '#4caf50',
  electric: '#facc15',
  psychic: '#e040fb',
  ice: '#81d4fa',
  dragon: '#7b1fa2',
  dark: '#37474f',
  fairy: '#f48fb1',
  fighting: '#bf360c',
  poison: '#8e24aa',
  ground: '#a1887f',
  rock: '#78909c',
  bug: '#8bc34a',
  ghost: '#512da8',
  steel: '#90a4ae',
  flying: '#90caf9',
  normal: '#9e9e9e',
}

/**
 * Obtiene el color representativo para un tipo de Pokémon.
 *
 * @param tipo - Nombre del tipo (por ejemplo, "fire", "water", "grass").
 * @returns Código de color en hexadecimal asociado al tipo, o un gris neutro si
 *          el tipo no está registrado.
 */
export const obtenerColorTipo = (tipo: string): string =>
  COLORES_TIPO[tipo] ?? '#555'
