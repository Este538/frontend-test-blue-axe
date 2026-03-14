import { useState, useEffect } from 'react';
import { useDespacho, useSelectorApp } from './useStore';
import { establecerTerminoBusqueda, limpiarBusqueda } from '@/caracteristicas/pokemon/pokemonSlice';
import { buscarPokemon } from '@/caracteristicas/pokemon/pokemonThunks';

const TIEMPO_ESPERA_MS = 500;

/**
 * Hook para manejar la lógica de búsqueda de Pokémon con debounce.
 *
 * Proporciona el término de búsqueda, el estado de carga y los manejadores para
 * cambiar o limpiar el término.
 */
export const useBuscador = () => {
  const despacho = useDespacho();
  const terminoEnStore = useSelectorApp(estado => estado.pokemon.terminoBusqueda);
  const estadoBusqueda = useSelectorApp(estado => estado.pokemon.estadoBusqueda);
  const [terminoLocal, setTerminoLocal] = useState(terminoEnStore);

  useEffect(() => {
    if (!terminoLocal.trim()) {
      return;
    }
    const temporizador = setTimeout(() => {
      despacho(establecerTerminoBusqueda(terminoLocal));
      despacho(buscarPokemon(terminoLocal));
    }, TIEMPO_ESPERA_MS);

    return () => clearTimeout(temporizador);
  }, [terminoLocal, despacho]);

  /** Actualiza el término de búsqueda local. */
  const alCambiarTermino = (valor: string) => setTerminoLocal(valor);

  /** Limpia el término de búsqueda local sin resetear los resultados. */
  const alLimpiar = () => {
    setTerminoLocal('');
  }

  return {
    termino: terminoLocal,
    estaCargando: estadoBusqueda === 'cargando',
    alCambiarTermino,
    alLimpiar,
  }
}
