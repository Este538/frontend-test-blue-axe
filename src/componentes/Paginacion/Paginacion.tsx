import { usePaginacion } from '@/hooks/usePaginacion';
import Modal from '@/componentes/Modal';
import { useSelectorApp } from '@/hooks/useStore';
import estilos from './Paginacion.module.css';

/**
 * Componente de paginación usado en las vistas de lista y búsqueda.
 *
 * Muestra controles para cambiar de página, ingresar una página específica y
 * valida que la página solicitada sea válida (mostrando un modal si no lo es).
 */
const Paginacion = () => {
  const {
    paginaActual,
    totalPaginas,
    entradaPagina,
    mostrarModalPaginaInvalida,
    irAPaginaAnterior,
    irAPaginaSiguiente,
    alCambiarEntradaPagina,
    alConfirmarPagina,
    cerrarModal,
  } = usePaginacion();

  const modo = useSelectorApp(estado => estado.pokemon.modo);
  const estadoBusqueda = useSelectorApp(estado => estado.pokemon.estadoBusqueda);
  const estadoPagina = useSelectorApp(estado => estado.pokemon.estadoPagina);

  const estaActivo =
    modo === 'listado'
      ? estadoPagina === 'exitoso'
      : estadoBusqueda === 'exitoso'

  if (!estaActivo) return null;

  return (
    <>
      <nav className={estilos.navegacion} aria-label="Paginación">
        <button
          className={estilos.botonFlecha}
          onClick={irAPaginaAnterior}
          disabled={paginaActual <= 1}
          aria-label="Página anterior"
        >
          ◂
        </button>

        <span className={estilos.infoPagina}>
          <span className={estilos.paginaActual}>{paginaActual}</span>
          <span className={estilos.separador}>/</span>
          <span className={estilos.totalPaginas}>{totalPaginas}</span>
        </span>

        <button
          className={estilos.botonFlecha}
          onClick={irAPaginaSiguiente}
          disabled={paginaActual >= totalPaginas}
          aria-label="Página siguiente"
        >
          ▸
        </button>

        <div className={estilos.salto}>
          <input
            className={estilos.inputPagina}
            type="text"
            inputMode="numeric"
            value={entradaPagina}
            onChange={evento => alCambiarEntradaPagina(evento.target.value)}
            onKeyDown={evento => evento.key === 'Enter' && alConfirmarPagina()}
            placeholder="Ir a…"
            aria-label="Ir a página"
          />
          <button
            className={estilos.botonIr}
            onClick={alConfirmarPagina}
            aria-label="Confirmar página"
          >
            ↵
          </button>
        </div>
      </nav>

      {mostrarModalPaginaInvalida && (
        <Modal
          mensaje={`Esa página no existe. El rango válido es del 1 al ${totalPaginas}.`}
          alCerrar={cerrarModal}
        />
      )}
    </>
  )
}

export default Paginacion;
