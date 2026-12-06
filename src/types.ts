import type { SPECIES } from './data/species'

export interface Biome {
    name: BiomeName
    stats: Record<TileStatName, number>
    constraints: Mobility[]
}

export type BiomeName = 'prairie' | 'forest'

export interface Weather {
    name: WeatherName
    effect: (scope: TileStatName, value: number) => void
}

export type TileStatName = 'heat' | 'brightness' | 'smell' | 'hype' | 'vegetation' | 'humidity'

export type WeatherName = 'none' | 'sunny' | 'rain' | 'snow' | 'sandstorm' | 'foggy'

export type ResourceName = 'food' | 'wood' | 'stone' | 'cookedFood'

export interface Resource {
    age: number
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

export interface Preferences {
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
    preferences: Record<TileStatName, Preferences>
    mobility: Mobility
    evolution?: number
}

export type TileState = 'explored' | 'unexplored'

export type SpeciesId = keyof typeof SPECIES
