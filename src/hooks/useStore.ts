import { useDispatch, useSelector } from 'react-redux';
import type { EstadoRaiz, DespachoApp } from '@/app/store';

/**
 * Hook personalizado para obtener el despachador tipado de la aplicación.
 *
 * @returns El hook `dispatch` con el tipo de acciones de la aplicación.
 */
export const useDespacho = () => useDispatch<DespachoApp>();

/**
 * Hook personalizado para seleccionar datos del estado global tipado.
 *
 * @param selector - Función que recibe el estado raíz y devuelve el valor deseado.
 * @returns El valor seleccionado del estado.
 */
export const useSelectorApp = <T>(selector: (estado: EstadoRaiz) => T): T =>
  useSelector<EstadoRaiz, T>(selector);
