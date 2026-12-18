import type { Pokemon } from './classes/Pokemon'
import type { SPECIES } from './data/species'

export type TileStatName = 'heat' | 'brightness' | 'smell' | 'hype' | 'vegetation' | 'humidity'
export type TileStatNameNoHype = Exclude<TileStatName, 'hype'>

export type TileState = { status: 'explored' } | { status: 'wild'; explored: number }

export type BiomeName = 'prairie' | 'forest'

export interface Biome {
    name: BiomeName
    stats: Record<TileStatName, number>
    constraints: Mobility[]
    gatherable: { resource: ResourceName; part: number }[]
}

export type WeatherName = 'none' | 'sunny' | 'rain' | 'snow' | 'sandstorm' | 'foggy'

export interface Weather {
    name: WeatherName
    effect: (scope: TileStatName, value: number) => void
}

export type ResourceName = FoodResource | MaterialResource

export type FoodResource = 'foodBasic' | 'foodCooked' | 'foodRotten'
export type MaterialResource = 'wood' | 'stone'

export interface Resource {
    age: number
    quantity: number
}

export type SkillName =
    | 'farming' // ok
    | 'gathering' // ok
    | 'cut' // ok
    | 'dig'
    | 'cooking'
    | 'exploration' // ok
    | 'combat' // ok
    | 'building'
    | 'fire'
    | 'scent' // ok
    | 'odor' // ok
    | 'heat' // ok
    | 'cold' // ok
    | 'light' // ok
    | 'water' // ok
    | 'weather'
    | 'terraforming'
    | 'transport' // ok
    | 'delivery'
    | 'sharing'
    | 'synchronize'
    | 'chief'
    | 'music' // ok
    | 'dance'
    | 'heal'

export interface Skill {
    name: SkillName
    level: number
}

export type SkillEfficiency =
    | 'farming'
    | 'gathering'
    | 'combat'
    | 'exploration'
    | 'scent'
    | 'odor'
    | 'heat'
    | 'cold'
    | 'light'
    | 'water'
    | 'music'
    | 'cut'
    | 'transport'

export interface Preference {
    min: number
    max: number
}

export type AbilityName = 'idk'

export type Mobility = 'walk' | 'swim' | 'fly'

export interface Species {
    id: number
    name: string
    skills: [SkillName, SkillName]
    ability: AbilityName
    preferences: Record<TileStatNameNoHype, Preference>
    mobility: Mobility
    power: number
    health: number
    body: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13 | 14
    evolution?: number
    wildStats?: WildStats
}

export type SpeciesId = keyof typeof SPECIES

export interface WildStats {
    biomes: BiomeName[]
}

export interface Threshold {
    threshold: number
    color: string
}

export interface TransportRoute {
    transporter: Pokemon
    origin: string
    destination: string
    resource: ResourceName | undefined
}
