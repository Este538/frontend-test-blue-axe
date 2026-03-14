import { useEffect, useRef } from 'react';
import { useDespacho, useSelectorApp } from '@/hooks/useStore';
import { cargarTodosLosNombres, cargarDetalleDePagina } from '@/caracteristicas/pokemon/pokemonThunks';
import { irAlInicio, establecerPagina } from '@/caracteristicas/pokemon/pokemonSlice';
import NombreCompleto from '@/componentes/NombreCompleto';
import Buscador from '@/componentes/Buscador';
import Contenido from '@/componentes/Contenido';
import Paginacion from '@/componentes/Paginacion';
import estilos from './ContenedorCentral.module.css';

const POKEMON_POR_PAGINA = 6;

/**
 * Contenedor principal de la aplicación.
 *
 * Se encarga de inicializar la carga de datos, gestionar la paginación y mostrar
 * los componentes principales (buscador, contenido y paginación).
 */
const ContenedorCentral = () => {
  const despacho = useDespacho();
  const estadoNombres = useSelectorApp(estado => estado.pokemon.estadoNombres);
  const todosLosPokemon = useSelectorApp(estado => estado.pokemon.todosLosPokemon);
  const paginaActual = useSelectorApp(estado => estado.pokemon.paginaActual);
  const modo = useSelectorApp(estado => estado.pokemon.modo);
  const refContenido = useRef<HTMLElement>(null);

  // Cargar todos los nombres al iniciar
  useEffect(() => {
    if (estadoNombres === 'inactivo') {
      despacho(cargarTodosLosNombres());
    }
  }, [estadoNombres, despacho]);

  // Cargar detalles de la página actual cuando cambia la página o los nombres
  useEffect(() => {
    if (modo !== 'listado' || todosLosPokemon.length === 0) return;

    const inicio = (paginaActual - 1) * POKEMON_POR_PAGINA;
    const nombresDePagina = todosLosPokemon
      .slice(inicio, inicio + POKEMON_POR_PAGINA)
      .map(pokemon => pokemon.nombre);

    despacho(cargarDetalleDePagina(nombresDePagina));
  }, [paginaActual, todosLosPokemon, modo, despacho]);

  // Scroll a la parte superior del contenido al cambiar de página
  useEffect(() => {
    if (refContenido.current) {
      refContenido.current.scrollTop = 0;
    }
  }, [paginaActual]);

  const alVolverAlInicio = () => {
    despacho(irAlInicio());
    despacho(establecerPagina(1));
  }

  return (
    <main className={estilos.contenedor}>
      <div className={estilos.interior}>

        <header className={estilos.encabezado}>
          <NombreCompleto />
          {modo === 'busqueda' && (
            <button className={estilos.botonInicio} onClick={alVolverAlInicio}>
              ⌂ Ver todos
            </button>
          )}
        </header>

        <section className={estilos.seccionBuscador}>
          <Buscador />
        </section>

        <section className={estilos.seccionContenido} ref={refContenido}>
          <Contenido />
        </section>

        <footer className={estilos.seccionPaginacion}>
          <Paginacion />
        </footer>

      </div>
    </main>
  )
}

export default ContenedorCentral;
