import { configureStore } from '@reduxjs/toolkit';
import pokemonReducer from '@/caracteristicas/pokemon/pokemonSlice';

/**
 * Store de Redux de la aplicación.
 *
 * Contiene el slice `pokemon` que maneja el estado global de la búsqueda,
 * paginación y los detalles de los Pokémon.
 */
export const store = configureStore({
  reducer: {
    pokemon: pokemonReducer,
  },
});

/** Estado raíz completo de la aplicación. */
export type EstadoRaiz = ReturnType<typeof store.getState>

/** Tipo de dispatch tipado para la aplicación. */
export type DespachoApp = typeof store.dispatch
