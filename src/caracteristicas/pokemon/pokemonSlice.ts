import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { EstadoPokemon, DetallePokemon, ElementoListaPokemon } from '@/tipos/pokemon.tipos';
import { cargarTodosLosNombres, cargarDetalleDePagina, buscarPokemon } from './pokemonThunks';

/**
 * Estado inicial del slice de Pokémon.
 */
const estadoInicial: EstadoPokemon = {
  todosLosPokemon: [],
  estadoNombres: 'inactivo',
  pokemonPaginaActual: [],
  estadoPagina: 'inactivo',
  resultadosBusqueda: [],
  estadoBusqueda: 'inactivo',
  terminoBusqueda: '',
  paginaActual: 1,
  modo: 'listado',
  error: null,
}

/**
 * Slice de Redux que maneja el estado global relacionado con los Pokémon.
 *
 * Incluye estados para la carga de nombres, paginación, búsqueda y errores.
 */
const pokemonSlice = createSlice({
  name: 'pokemon',
  initialState: estadoInicial,
  reducers: {
    /**
     * Establece el término de búsqueda y reinicia la página a 1.
     */
    establecerTerminoBusqueda: (estado, accion: PayloadAction<string>) => {
      estado.terminoBusqueda = accion.payload;
      estado.paginaActual = 1;
    },
    /**
     * Limpia los resultados y vuelve al modo de listado.
     */
    limpiarBusqueda: (estado) => {
      estado.terminoBusqueda = '';
      estado.resultadosBusqueda = [];
      estado.estadoBusqueda = 'inactivo';
      estado.paginaActual = 1;
      estado.modo = 'listado';
    },
    /**
     * Cambia la página actual en la paginación.
     */
    establecerPagina: (estado, accion: PayloadAction<number>) => {
      estado.paginaActual = accion.payload;
    },
    /**
     * Restablece el estado para volver al listado principal.
     */
    irAlInicio: (estado) => {
      estado.modo = 'listado';
      estado.terminoBusqueda = '';
      estado.resultadosBusqueda = [];
      estado.estadoBusqueda = 'inactivo';
      estado.paginaActual = 1;
    },
  },
  extraReducers: (constructor) => {
    constructor
      .addCase(cargarTodosLosNombres.pending, (estado) => {
        estado.estadoNombres = 'cargando'
      })
      .addCase(cargarTodosLosNombres.fulfilled, (estado, accion: PayloadAction<ElementoListaPokemon[]>) => {
        estado.estadoNombres = 'exitoso'
        estado.todosLosPokemon = accion.payload
      })
      .addCase(cargarTodosLosNombres.rejected, (estado, accion) => {
        estado.estadoNombres = 'fallido'
        estado.error = accion.error.message ?? 'Error al cargar nombres'
      })

    constructor
      .addCase(cargarDetalleDePagina.pending, (estado) => {
        estado.estadoPagina = 'cargando'
        estado.pokemonPaginaActual = []
      })
      .addCase(cargarDetalleDePagina.fulfilled, (estado, accion: PayloadAction<DetallePokemon[]>) => {
        estado.estadoPagina = 'exitoso'
        estado.pokemonPaginaActual = accion.payload
      })
      .addCase(cargarDetalleDePagina.rejected, (estado, accion) => {
        estado.estadoPagina = 'fallido'
        estado.error = accion.error.message ?? 'Error al cargar página'
      })

    constructor
      .addCase(buscarPokemon.pending, (estado) => {
        estado.estadoBusqueda = 'cargando'
        estado.modo = 'busqueda'
        estado.error = null
      })
      .addCase(buscarPokemon.fulfilled, (estado, accion: PayloadAction<DetallePokemon[]>) => {
        estado.estadoBusqueda = 'exitoso'
        estado.resultadosBusqueda = accion.payload
        estado.paginaActual = 1
      })
      .addCase(buscarPokemon.rejected, (estado, accion) => {
        estado.estadoBusqueda = 'fallido'
        estado.error = accion.error.message ?? 'Error en la búsqueda'
      })
  },
});

export const {
  establecerTerminoBusqueda,
  limpiarBusqueda,
  establecerPagina,
  irAlInicio,
} = pokemonSlice.actions

export default pokemonSlice.reducer;
