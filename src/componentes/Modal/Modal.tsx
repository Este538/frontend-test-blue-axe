import estilos from './Modal.module.css';

interface PropiedadesModal {
  /** Mensaje a mostrar dentro del modal. */
  mensaje: string;
  /** Callback que se ejecuta al cerrar el modal. */
  alCerrar: () => void;
}

/**
 * Modal simple para mostrar advertencias o mensajes que requieren confirmación.
 *
 * Se cierra al hacer clic fuera de la caja o al presionar el botón "Entendido".
 */
const Modal = ({ mensaje, alCerrar }: PropiedadesModal) => (
  <div className={estilos.fondo} role="dialog" aria-modal="true" onClick={alCerrar}>
    <div className={estilos.caja} onClick={evento => evento.stopPropagation()}>
      <span className={estilos.icono}>⚠</span>
      <p className={estilos.mensaje}>{mensaje}</p>
      <button className={estilos.boton} onClick={alCerrar} autoFocus>
        Entendido
      </button>
    </div>
  </div>
)

export default Modal;
