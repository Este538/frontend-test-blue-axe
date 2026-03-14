import { createAsyncThunk } from '@reduxjs/toolkit'
import {
  servicioApi,
  normalizarDetalle,
  normalizarNombres,
  extraerNombresEvolucion,
} from '@/servicios/pokemonApi'
import { filtrarDifuso } from '@/utilidades/busquedaDifusa'
import type { DetallePokemon, ElementoListaPokemon } from '@/tipos/pokemon.tipos'
import type { EstadoRaiz } from '@/app/store'

/**
 * Carga todos los nombres de Pokémon disponibles en la API.
 */
export const cargarTodosLosNombres = createAsyncThunk<ElementoListaPokemon[]>(
  'pokemon/cargarTodosLosNombres',
  async () => {
    const respuesta = await servicioApi.obtenerTodosLosNombres()
    return normalizarNombres(respuesta)
  }
)

/**
 * Carga el detalle de un conjunto de Pokémon (por nombres) para una página.
 */
export const cargarDetalleDePagina = createAsyncThunk<DetallePokemon[], string[]>(
  'pokemon/cargarDetalleDePagina',
  async (nombres: string[]) => {
    const resultados = await Promise.allSettled(
      nombres.map(nombre => servicioApi.obtenerDetalle(nombre))
    )
    return resultados
      .filter((resultado): resultado is PromiseFulfilledResult<Awaited<ReturnType<typeof servicioApi.obtenerDetalle>>> =>
        resultado.status === 'fulfilled'
      )
      .map(resultado => normalizarDetalle(resultado.value))
  }
)

/**
 * Busca Pokémon por término y devuelve coincidencias relevantes.
 *
 * La búsqueda difusa se aplica sobre los nombres de todos los Pokémon y se limita
 * inicialmente a 12 resultados. Luego se expanden los resultados con Pokémon del mismo
 * tipo y de la cadena evolutiva del primer resultado.
 */
export const buscarPokemon = createAsyncThunk<DetallePokemon[], string>(
  'pokemon/buscar',
  async (termino: string, { getState }) => {
    const estado = getState() as EstadoRaiz
    const todosLosNombres = estado.pokemon.todosLosPokemon.map(p => p.nombre)

    const nombresFiltrados = filtrarDifuso(termino, todosLosNombres).slice(0, 12)
    if (nombresFiltrados.length === 0) return []

    const resultadosIniciales = await Promise.allSettled(
      nombresFiltrados.map(nombre => servicioApi.obtenerDetalle(nombre))
    )
    const detallesIniciales = resultadosIniciales
      .filter((r): r is PromiseFulfilledResult<Awaited<ReturnType<typeof servicioApi.obtenerDetalle>>> =>
        r.status === 'fulfilled'
      )
      .map(r => normalizarDetalle(r.value))

    if (detallesIniciales.length === 0) return []

    const pokemonPrincipal = detallesIniciales[0]
    const nombresAdicionales = new Set<string>()

    // Pokémon del mismo tipo (máximo 15 por tipo)
    const resultadosTipo = await Promise.allSettled(
      pokemonPrincipal.tipos.map(tipo => servicioApi.obtenerPorTipo(tipo))
    )
    for (const resultado of resultadosTipo) {
      if (resultado.status === 'fulfilled') {
        resultado.value.pokemon
          .slice(0, 15)
          .forEach(p => nombresAdicionales.add(p.pokemon.name))
      }
    }

    // Pokémon de la cadena evolutiva
    try {
      const especies = await servicioApi.obtenerEspecies(pokemonPrincipal.nombre)
      const cadena = await servicioApi.obtenerCadenaEvolucion(especies.evolution_chain.url)
      extraerNombresEvolucion(cadena.chain)
        .filter(nombre => nombre !== pokemonPrincipal.nombre)
        .forEach(nombre => nombresAdicionales.add(nombre))
    } catch {
      // La cadena evolutiva es opcional
    }

    const resultadosAdicionales = await Promise.allSettled(
      [...nombresAdicionales].map(nombre => servicioApi.obtenerDetalle(nombre))
    )
    const detallesAdicionales = resultadosAdicionales
      .filter((r): r is PromiseFulfilledResult<Awaited<ReturnType<typeof servicioApi.obtenerDetalle>>> =>
        r.status === 'fulfilled'
      )
      .map(r => normalizarDetalle(r.value))

    // Deduplicar por id
    const vistos = new Set<number>()
    return [...detallesIniciales, ...detallesAdicionales].filter(pokemon => {
      if (vistos.has(pokemon.id)) return false
      vistos.add(pokemon.id)
      return true
    })
  }
)
