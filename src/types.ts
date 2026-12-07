import type { SPECIES } from './data/species'

export type TileStatName = 'heat' | 'brightness' | 'smell' | 'hype' | 'vegetation' | 'humidity'

export type TileState = { status: 'explored' } | { status: 'wild'; explored: number }

export type BiomeName = 'prairie' | 'forest'

export interface Biome {
    name: BiomeName
    stats: Record<TileStatName, number>
    constraints: Mobility[]
}

export type WeatherName = 'none' | 'sunny' | 'rain' | 'snow' | 'sandstorm' | 'foggy'

export interface Weather {
    name: WeatherName
    effect: (scope: TileStatName, value: number) => void
}

export type ResourceName = 'food' | 'wood' | 'stone' | 'cookedFood'

export interface Resource {
    age: number
    quantity: number
}

export type SkillName =
    | 'farming'
    | 'gathering'
    | 'exploration'
    | 'combat'
    | 'building'
    | 'fire'
    | 'smell'
    | 'moving'
    | 'delivery'
    | 'synchronize'
    | 'cut'
    | 'dig'

export interface Skill {
    name: SkillName
    level: number
}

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
    preferences: Record<TileStatName, Preference>
    mobility: Mobility
    evolution?: number
}

export type SpeciesId = keyof typeof SPECIES
