import type { DetallePokemon, ElementoListaPokemon } from '@/tipos/pokemon.tipos';

/** URL base de la API de PokéAPI. */
const URL_BASE = 'https://pokeapi.co/api/v2';

/**
 * Obtiene JSON desde una URL y lanza un error si la respuesta no es OK.
 *
 * @param url - URL de la cual obtener los datos.
 * @returns Resultado parseado como JSON del tipo genérico `T`.
 */
const obtenerJson = async <T>(url: string): Promise<T> => {
  const respuesta = await fetch(url);
  if (!respuesta.ok) throw new Error(`Error HTTP ${respuesta.status}`);
  return respuesta.json() as Promise<T>;
}

interface RespuestaNombres {
  results: { name: string; url: string }[];
}

interface RespuestaDetalle {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: { other: { 'official-artwork': { front_default: string | null } } };
  types: { type: { name: string } }[];
}

interface RespuestaTipo {
  pokemon: { pokemon: { name: string } }[];
}

interface EslabonesEvolucion {
  species: { name: string };
  evolves_to: EslabonesEvolucion[];
}

interface RespuestaEspecies {
  evolution_chain: { url: string };
}

interface RespuestaCadenaEvolucion {
  chain: EslabonesEvolucion;
}

export const servicioApi = {
  /**
   * Obtiene todos los nombres de Pokémon (limitado al total conocido).
   */
  obtenerTodosLosNombres: (): Promise<RespuestaNombres> =>
    obtenerJson(`${URL_BASE}/pokemon?limit=1025&offset=0`),

  /**
   * Obtiene el detalle de un Pokémon por nombre o ID.
   */
  obtenerDetalle: (nombreOId: string | number): Promise<RespuestaDetalle> =>
    obtenerJson(`${URL_BASE}/pokemon/${nombreOId}`),

  /**
   * Obtiene todos los Pokémon de un tipo específico.
   */
  obtenerPorTipo: (tipo: string): Promise<RespuestaTipo> =>
    obtenerJson(`${URL_BASE}/type/${tipo}`),

  /**
   * Obtiene información de especies para un Pokémon (incluye cadena de evolución).
   */
  obtenerEspecies: (nombre: string): Promise<RespuestaEspecies> =>
    obtenerJson(`${URL_BASE}/pokemon-species/${nombre}`),

  /**
   * Obtiene la cadena de evolución desde una URL específica.
   */
  obtenerCadenaEvolucion: (url: string): Promise<RespuestaCadenaEvolucion> =>
    obtenerJson(url),
}

/**
 * Normaliza el detalle de la API a la forma usada por la UI.
 *
 * @param crudo - Respuesta original de la API.
 * @returns Objeto `DetallePokemon` listo para manejar en la aplicación.
 */
export const normalizarDetalle = (crudo: RespuestaDetalle): DetallePokemon => ({
  id: crudo.id,
  nombre: crudo.name,
  urlImagen: crudo.sprites.other['official-artwork'].front_default ?? '',
  tipos: crudo.types.map(t => t.type.name),
  peso: crudo.weight,
  altura: crudo.height,
});

/**
 * Extrae recursivamente los nombres de la cadena de evolución.
 *
 * La API entrega una estructura anidada con los pasos de evolución; esta función
 * la aplana en un arreglo de nombres.
 *
 * @param eslabon - Nodo de la cadena de evolución.
 * @returns Lista de nombres de Pokémon en el árbol de evolución.
 */
export const extraerNombresEvolucion = (eslabon: EslabonesEvolucion): string[] => {
  const nombres = [eslabon.species.name]
  for (const siguiente of eslabon.evolves_to) {
    nombres.push(...extraerNombresEvolucion(siguiente))
  }
  return nombres
}

/**
 * Normaliza la respuesta de nombres de Pokémon a un arreglo de elementos para la UI.
 *
 * @param resultado - Respuesta de la API con los nombres y URLs.
 */
export const normalizarNombres = (resultado: RespuestaNombres): ElementoListaPokemon[] =>
  resultado.results.map(p => ({ nombre: p.name, url: p.url }))
