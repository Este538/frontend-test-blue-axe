import { useSelectorApp } from '@/hooks/useStore';
import TarjetaPokemon from '@/componentes/TarjetaPokemon';
import estilos from './Contenido.module.css';

const EstadoVacio = () => (
  <div className={estilos.centrado}>
    <span className={estilos.icono}>⊙</span>
    <p className={estilos.mensaje}>Escribe el nombre de un Pokémon para buscarlo</p>
  </div>
);

const EstadoCargando = () => (
  <div className={estilos.grilla}>
    {Array.from({ length: 6 }).map((_, indice) => (
      <div
        key={indice}
        className={estilos.esqueleto}
        style={{ animationDelay: `${indice * 0.07}s` }}
      />
    ))}
  </div>
);

const SinResultados = ({ termino }: { termino: string }) => (
  <div className={estilos.centrado}>
    <span className={estilos.icono}>✕</span>
    <p className={estilos.mensaje}>No se encontraron resultados para "{termino}"</p>
  </div>
);

/**
 * Contenedor principal del contenido que muestra la lista de Pokémon.
 *
 * Alterna entre varios estados según el modo (listado o búsqueda) y el estado de
 * carga/resultado del fetch.
 */
const Contenido = () => {
  const modo = useSelectorApp(estado => estado.pokemon.modo);
  const estadoPagina = useSelectorApp(estado => estado.pokemon.estadoPagina);
  const estadoBusqueda = useSelectorApp(estado => estado.pokemon.estadoBusqueda);
  const pokemonPaginaActual = useSelectorApp(estado => estado.pokemon.pokemonPaginaActual);
  const resultadosBusqueda = useSelectorApp(estado => estado.pokemon.resultadosBusqueda);
  const terminoBusqueda = useSelectorApp(estado => estado.pokemon.terminoBusqueda);
  const paginaActual = useSelectorApp(estado => estado.pokemon.paginaActual);

  const POKEMON_POR_PAGINA = 6;
  const inicio = (paginaActual - 1) * POKEMON_POR_PAGINA;

  if (modo === 'listado') {
    if (estadoPagina === 'cargando') return <EstadoCargando />
    return (
      <section className={estilos.grilla} aria-label="Lista de Pokémon">
        {pokemonPaginaActual.map(pokemon => (
          <TarjetaPokemon key={pokemon.id} pokemon={pokemon} />
        ))}
      </section>
    );
  }

  // Modo búsqueda
  if (estadoBusqueda === 'cargando') return <EstadoCargando />;
  if (estadoBusqueda === 'inactivo') return <EstadoVacio />;
  if (estadoBusqueda === 'exitoso' && resultadosBusqueda.length === 0)
    return <SinResultados termino={terminoBusqueda} />;

  const pokemonVisibles = resultadosBusqueda.slice(inicio, inicio + POKEMON_POR_PAGINA);

  return (
    <section className={estilos.grilla} aria-label="Resultados de búsqueda">
      {pokemonVisibles.map(pokemon => (
        <TarjetaPokemon key={pokemon.id} pokemon={pokemon} />
      ))}
    </section>
  );
}

export default Contenido;
