import type { DetallePokemon } from '@/tipos/pokemon.tipos';
import { obtenerColorTipo } from '@/utilidades/coloresTipo';
import estilos from './TarjetaPokemon.module.css';

interface PropiedadesTarjeta {
  /** Detalle del Pokémon a mostrar en la tarjeta. */
  pokemon: DetallePokemon;
}

/**
 * Componente que muestra información clave de un Pokémon en formato de tarjeta.
 *
 * Muestra imagen, nombre, tipo(s), número, peso y altura. El color principal se
 * deriva del primer tipo del Pokémon.
 */
const TarjetaPokemon = ({ pokemon }: PropiedadesTarjeta) => {
  const colorPrincipal = obtenerColorTipo(pokemon.tipos[0] ?? 'normal');

  return (
    <article
      className={estilos.tarjeta}
      style={{ '--color-tipo': colorPrincipal } as React.CSSProperties}
    >
      <div className={estilos.fondoImagen}>
        {pokemon.urlImagen ? (
          <img
            src={pokemon.urlImagen}
            alt={pokemon.nombre}
            className={estilos.imagen}
            loading="lazy"
          />
        ) : (
          <span className={estilos.sinImagen}>?</span>
        )}
      </div>

      <div className={estilos.cuerpo}>
        <span className={estilos.numeroPokemon}>
          #{String(pokemon.id).padStart(3, '0')}
        </span>
        <h3 className={estilos.nombre}>{pokemon.nombre}</h3>

        <div className={estilos.tipos}>
          {pokemon.tipos.map(tipo => (
            <span
              key={tipo}
              className={estilos.etiquetaTipo}
              style={{ background: obtenerColorTipo(tipo) }}
            >
              {tipo}
            </span>
          ))}
        </div>

        <div className={estilos.datos}>
          <span>⚖ {(pokemon.peso / 10).toFixed(1)} kg</span>
          <span>↕ {(pokemon.altura / 10).toFixed(1)} m</span>
        </div>
      </div>
    </article>
  )
}

export default TarjetaPokemon;
