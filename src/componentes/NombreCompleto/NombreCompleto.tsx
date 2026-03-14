import estilos from './NombreCompleto.module.css';

/** Nombre completo que se muestra en el pie de página. */
const NOMBRE_DESARROLLADOR = 'Esteban Alfonso Pacheco Serralta';

/**
 * Componente que muestra una etiqueta "Desarrollador" junto con el nombre.
 */
const NombreCompleto = () => (
  <div className={estilos.contenedor}>
    <span className={estilos.etiqueta}>Desarrollador</span>
    <span className={estilos.nombre}>{NOMBRE_DESARROLLADOR}</span>
  </div>
)

export default NombreCompleto;
