import { useState } from 'react';
import { useDespacho, useSelectorApp } from './useStore';
import { establecerPagina } from '@/caracteristicas/pokemon/pokemonSlice';

const POKEMON_POR_PAGINA = 6;

/**
 * Hook para manejar la paginación en la UI.
 *
 * Provee el estado (página actual, total de páginas, valor de entrada) y las
 * funciones necesarias para navegar entre páginas y validar la entrada del usuario.
 */
export const usePaginacion = () => {
  const despacho = useDespacho();
  const paginaActual = useSelectorApp(estado => estado.pokemon.paginaActual);
  const modo = useSelectorApp(estado => estado.pokemon.modo);
  const totalResultados = useSelectorApp(estado =>
    modo === 'busqueda'
      ? estado.pokemon.resultadosBusqueda.length
      : estado.pokemon.todosLosPokemon.length
  );

  const totalPaginas = Math.max(1, Math.ceil(totalResultados / POKEMON_POR_PAGINA));
  const [entradaPagina, setEntradaPagina] = useState('');
  const [mostrarModalPaginaInvalida, setMostrarModalPaginaInvalida] = useState(false);

  /** Desplaza a la página anterior (si existe). */
  const irAPaginaAnterior = () => {
    if (paginaActual > 1) despacho(establecerPagina(paginaActual - 1));
  }

  /** Desplaza a la página siguiente (si existe). */
  const irAPaginaSiguiente = () => {
    if (paginaActual < totalPaginas) despacho(establecerPagina(paginaActual + 1));
  }

  /**
   * Actualiza el valor de entrada de página solo si es válido (número positivo).
   *
   * @param valor - Texto ingresado por el usuario.
   */
  const alCambiarEntradaPagina = (valor: string) => {
    if (valor === '' || /^[1-9]\d*$/.test(valor)) setEntradaPagina(valor);
  }

  /**
   * Confirma la página ingresada y cambia la página actual si es válida.
   * Muestra un modal de advertencia si el valor es inválido.
   */
  const alConfirmarPagina = () => {
    const numeroPagina = parseInt(entradaPagina, 10);
    if (!entradaPagina || isNaN(numeroPagina) || numeroPagina < 1 || numeroPagina > totalPaginas) {
      setMostrarModalPaginaInvalida(true);
    } else {
      despacho(establecerPagina(numeroPagina));
      setEntradaPagina('');
    }
  }

  const cerrarModal = () => setMostrarModalPaginaInvalida(false);

  return {
    paginaActual,
    totalPaginas,
    entradaPagina,
    mostrarModalPaginaInvalida,
    irAPaginaAnterior,
    irAPaginaSiguiente,
    alCambiarEntradaPagina,
    alConfirmarPagina,
    cerrarModal,
  }
}
