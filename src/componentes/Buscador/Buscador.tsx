import { useBuscador } from '@/hooks/useBuscador';
import BotonLimpiar from '@/componentes/BotonLimpiar';
import estilos from './Buscador.module.css';

/**
 * Componente que muestra un input de búsqueda con estado de carga y botón de limpiar.
 *
 * Utiliza el hook `useBuscador` para manejar el debounce y la lógica de búsqueda.
 */
const Buscador = () => {
  const { termino, estaCargando, alCambiarTermino, alLimpiar } = useBuscador();

  return (
    <div className={estilos.contenedor}>
      <div className={`${estilos.fila} ${estaCargando ? estilos.cargando : ''}`}>
        <span className={estilos.icono}>{estaCargando ? '⟳' : '⌕'}</span>
        <input
          className={estilos.input}
          type="text"
          value={termino}
          onChange={evento => alCambiarTermino(evento.target.value)}
          placeholder="Buscar Pokémon por nombre, tipo o evolución…"
          aria-label="Buscar Pokémon"
          autoComplete="off"
          spellCheck={false}
        />
        <BotonLimpiar visible={termino.length > 0} alLimpiar={alLimpiar} />
      </div>
      {estaCargando && <div className={estilos.lineaEscaneo} />}
    </div>
  )
}

export default Buscador;
