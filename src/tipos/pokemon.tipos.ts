/**
 * Representa un Pokémon en la lista principal obtenido de la API.
 */
export interface ElementoListaPokemon {
  /** Nombre del Pokémon. */
  nombre: string;
  /** URL a la API que contiene la información detallada. */
  url: string;
}

/**
 * Detalle de un Pokémon para mostrar en la UI.
 */
export interface DetallePokemon {
  /** Identificador único del Pokémon. */
  id: number;
  /** Nombre del Pokémon. */
  nombre: string;
  /** URL de la imagen del Pokémon. */
  urlImagen: string;
  /** Tipos del Pokémon (por ejemplo, ['fire', 'flying']). */
  tipos: string[];
  /** Peso en hectogramos (según la API). */
  peso: number;
  /** Altura en decímetros (según la API). */
  altura: number;
}

/** Estado de carga usado en los estados de la aplicación. */
export type EstadoCarga = 'inactivo' | 'cargando' | 'exitoso' | 'fallido';

/** Modo de vista actual de la UI principal. */
export type ModoVista = 'listado' | 'busqueda';

/**
 * Estructura del estado global de la aplicación de Pokémon.
 */
export interface EstadoPokemon {
  /** Todos los Pokémon obtenidos de la API (para paginación). */
  todosLosPokemon: ElementoListaPokemon[];
  /** Estado de carga al obtener los nombres de Pokémon. */
  estadoNombres: EstadoCarga;
  /** Detalles de los Pokémon en la página actual. */
  pokemonPaginaActual: DetallePokemon[];
  /** Estado de carga al obtener los detalles de la página. */
  estadoPagina: EstadoCarga;
  /** Resultados de búsqueda (detalles completos). */
  resultadosBusqueda: DetallePokemon[];
  /** Estado de carga de la búsqueda. */
  estadoBusqueda: EstadoCarga;
  /** Término de búsqueda actual. */
  terminoBusqueda: string;
  /** Página actual en la paginación. */
  paginaActual: number;
  /** Modo de vista actual (listado o búsqueda). */
  modo: ModoVista;
  /** Mensaje de error global o `null` si no hay error. */
  error: string | null;
}
