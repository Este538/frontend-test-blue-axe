import estilos from './BotonLimpiar.module.css';

interface PropiedadesBotonLimpiar {
  /** Indica si el botón debe mostrarse. */
  visible: boolean;
  /** Callback que se ejecuta al hacer clic para limpiar la búsqueda. */
  alLimpiar: () => void;
}

/**
 * Botón que limpia el término de búsqueda cuando está visible.
 *
 * Se renderiza solo si `visible` es `true`.
 */
const BotonLimpiar = ({ visible, alLimpiar }: PropiedadesBotonLimpiar) => {
  if (!visible) return null;

  return (
    <button
      className={estilos.boton}
      onClick={alLimpiar}
      aria-label="Limpiar búsqueda"
      type="button"
    >
      ✕
    </button>
  )
}

export default BotonLimpiar
