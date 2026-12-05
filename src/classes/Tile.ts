import type { Biome, ResourceName, Resource, WeatherName, TileStatName, TileState } from '@/types'
import type { Pokemon } from './Pokemon'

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
}
