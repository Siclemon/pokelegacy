import type {
    Biome,
    ResourceName,
    Resource,
    WeatherName,
    TileStatName,
    TileState,
    SpeciesId,
} from '@/types'
import type { Pokemon } from './Pokemon'
import { SPECIES } from '@/data/species'

export class Tile {
    x: number
    y: number
    biome: Biome
    stats: Record<TileStatName, number>
    resources: Record<ResourceName, Resource[]>
    pokemon: Pokemon[]
    weather: WeatherName
    state: TileState

    constructor(x: number, y: number, biome: Biome) {
        this.x = x
        this.y = y
        this.biome = biome
        this.stats = { ...biome.stats }
        this.pokemon = []
        this.weather = 'none'
        this.resources = {
            food: [],
            cookedFood: [],
            wood: [],
            stone: [],
        }
        this.state = 'explored'
    }

    canAcceptPokemon(pokemonId: SpeciesId): boolean {
        if (this.pokemon.length === 3) return false
        const species = SPECIES[pokemonId]
        return this.biome.constraints.includes(species.mobility)
    }

    hasSpecies(pokemonId: SpeciesId): boolean {
        return this.pokemon.some((pokemon) => pokemon.id === pokemonId)
    }
}
