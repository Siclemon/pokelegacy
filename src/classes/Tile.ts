import type {
    Biome,
    ResourceName,
    Resource,
    WeatherName,
    TileStatName,
    TileState,
    SpeciesId,
    Preference,
    SkillEfficiency,
    TileStatNameNoHype,
} from '@/types'
import type { Pokemon } from './Pokemon'
import { SPECIES } from '@/data/species'
import { WildPokemon } from './WildPokemon'
import { incrementTowards, randomElement, remove } from '@/utils'

const GROWTH_CONDITIONS = {
    MIN_BRIGHTNESS: 4,
    MIN_HUMIDITY: 3,
    MIN_HEAT: 2,
    MAX_HEAT: 8,
}
const GROWTH_FROM_VEGETATION = 0.0083
const GROWTH_FROM_FARMING = 0.0833
const GATHERING_RATE = 0.125
const CUTTING_RATE = 0.05
const MAX_STORAGE = 10
const FOOD_RESOURCES: ResourceName[] = ['foodBasic', 'foodCooked', 'foodRotten']
const MATERIALS_RESOURCES: ResourceName[] = ['wood', 'stone']
const ROTTING_AGE = 300
const STAT_CHANGE_RATE = 0.02

export class Tile {
    static exporationRateCounter = 1
    x: number
    y: number
    biome: Biome
    stats: Record<TileStatName, number>
    statsModifiers: Record<TileStatName, number>
    resources: Record<ResourceName, Resource[]>
    pokemon: Pokemon[]
    weather: WeatherName
    state: TileState
    gatherable: number
    explorationRate: number
    wildPokemon?: WildPokemon
    clickable: boolean

    constructor(x: number, y: number, biome: Biome, wild: boolean, wildPokemon?: WildPokemon) {
        this.x = x
        this.y = y
        this.biome = biome
        this.stats = { ...biome.stats }
        this.statsModifiers = {
            brightness: 0,
            heat: 0,
            smell: 0,
            hype: 0,
            vegetation: 0,
            humidity: 0,
        }
        this.pokemon = []
        this.weather = 'none'
        this.resources = {
            foodRotten: [],
            foodBasic: [],
            foodCooked: [],
            wood: [],
            stone: [],
        }
        this.state = wild ? { status: 'wild', explored: 0 } : { status: 'explored' }
        this.gatherable = 0
        this.explorationRate = Tile.exporationRateCounter *= 0.99
        if (wildPokemon) this.wildPokemon = wildPokemon
        this.clickable = false
    }

    canAcceptPokemon(speciesId: SpeciesId): boolean {
        return this.hasRoom && this.matchesConstraints(speciesId)
    }

    hasSpecies(speciesId: SpeciesId): boolean {
        return this.pokemon.some((pokemon) => pokemon.speciesId === speciesId)
    }

    removePokemon(speciesId: SpeciesId): Pokemon | undefined {
        const pokemonIndex = this.pokemon.findIndex((poke) => poke.speciesId === speciesId)
        if (pokemonIndex === -1) return undefined
        return this.pokemon.splice(pokemonIndex, 1)[0]
    }

    matchesPreferences(preferences: Record<TileStatNameNoHype, Preference>): boolean {
        for (const [statName, pref] of Object.entries(preferences) as [
            TileStatNameNoHype,
            Preference,
        ][])
            if (this.stats[statName] < pref.min || this.stats[statName] > pref.max) return false
        return true
    }

    get hasRoom(): boolean {
        return this.pokemon.length < 3
    }

    matchesConstraints(speciesId: SpeciesId): boolean {
        return this.biome.constraints.includes(SPECIES[speciesId].mobility)
    }

    tick() {
        if (this.state.status === 'explored') {
            this.ageResources()
            this.grow()
            this.gather()
            if (this.pokemon.some((pokemon) => pokemon.species.skills.includes('cut'))) this.cut()
            this.rot()
            this.decayRottenFood()
            this.updateTileStats()
        } else {
            if (this.wildPokemon && this.state.explored >= this.wildPokemon.spawnThreshold)
                this.fightWild()
            else this.explore()
        }
        this.pokemon.forEach((pokemon) => pokemon.tick(this.stats))
    }

    ageResources() {
        for (const resource of Object.values(this.resources))
            for (const unit of resource) {
                unit.age++
            }
    }

    grow() {
        this.gatherable = Math.min(this.gatherable + this.production, MAX_STORAGE)
    }

    get production(): number {
        if (
            this.stats.brightness < GROWTH_CONDITIONS.MIN_BRIGHTNESS ||
            this.stats.humidity < GROWTH_CONDITIONS.MIN_HUMIDITY ||
            this.stats.heat < GROWTH_CONDITIONS.MIN_HEAT ||
            this.stats.heat > GROWTH_CONDITIONS.MAX_HEAT
        )
            return 0

        let farmingWork = 0
        for (const pokemon of this.pokemon) {
            farmingWork += pokemon.getEfficiency('farming')
        }

        return this.stats.vegetation * GROWTH_FROM_VEGETATION + farmingWork * GROWTH_FROM_FARMING
    }

    gather() {
        if (this.gatherable <= 0) return
        const gatheredResource = this.chooseGatheredResource()
        const toGather = this.gathering
        const availableStorage = this.getAvailableStorageForType(gatheredResource)
        const gathered = Math.min(toGather, availableStorage)
        if (gathered <= 0) return
        this.gatherable -= gathered
        this.resources[gatheredResource].push({ age: 0, quantity: gathered })
    }

    chooseGatheredResource(): ResourceName {
        let rng = Math.random()
        for (const option of this.biome.gatherable) {
            if (rng < option.part) return option.resource
            rng -= option.part
        }

        return this.biome.gatherable[0]!.resource
    }

    get gathering(): number {
        const quantity = this.getTotalPokemonEfficiency('gathering') * GATHERING_RATE
        return Math.min(quantity, this.gatherable)
    }

    cut() {
        if (this.gatherable <= 0) return
        const toCut = this.cutting
        const availableStorage = this.getAvailableStorageForType('wood')
        const cut = Math.min(toCut, availableStorage)
        if (cut <= 0) return
        this.gatherable -= cut
        this.resources.wood.push({ age: 0, quantity: cut })
    }

    get cutting(): number {
        const quantity = this.getTotalPokemonEfficiency('cut') * CUTTING_RATE
        return Math.min(quantity, this.gatherable)
    }

    rot() {
        const rotting = this.resources.foodBasic.filter((unit) => unit.age >= this.rottingRate)
        for (const unit of rotting) {
            remove(this.resources.foodBasic, unit)
            this.resources.foodRotten.push({ age: 0, quantity: unit.quantity })
        }
    }

    get rottingRate() {
        return ROTTING_AGE * (1 + (5 - this.stats.heat) * 0.1)
    }

    decayRottenFood() {
        this.resources.foodRotten = this.resources.foodRotten.filter(
            (unit) => unit.age < this.rottingRate * 3,
        )
    }

    explore() {
        if (this.state.status === 'explored') return
        this.state.explored += this.getTotalPokemonEfficiency('exploration') * this.explorationRate
        if (this.state.explored >= 100) this.state = { status: 'explored' }
    }

    fightWild() {
        if (!this.wildPokemon) return
        this.wildPokemon.health -= this.getTotalPokemonEfficiency('combat')
        if (this.wildPokemon.health > 0) this.damagePokemons()
    }

    damagePokemons() {
        if (this.pokemon.length === 0 || !this.wildPokemon) return
        const target = randomElement(this.pokemon)
        // target.health -= this.wildPokemon.power
        target.hunger += this.wildPokemon.power / 20
    }

    limitResourceQuantity(resourceName: ResourceName) {
        const resource = this.resources[resourceName]
        const overflow = resource.reduce((res, v) => res + v.quantity, 0) - MAX_STORAGE
        if (overflow <= 0) return
        this.useResource(resourceName, overflow)
    }

    useResource(resourceName: ResourceName, quantity: number): number {
        const resource = this.resources[resourceName]
        let totalUsed = 0

        for (const unit of resource) {
            const used = Math.min(quantity, unit.quantity)
            quantity -= used
            unit.quantity -= used
            totalUsed += used
            if (quantity <= 0) break
        }
        this.resources[resourceName] = resource.filter((res) => res.quantity > 0)
        return totalUsed
    }

    takeResource(resourceName: ResourceName, quantity: number): Resource[] {
        const resource = this.resources[resourceName]
        const totalTaken: Resource[] = []

        while (resource.length) {
            if (resource[0]!.quantity >= quantity) {
                quantity -= resource[0]!.quantity
                totalTaken.push(resource.shift()!)
            } else if (resource[0]!.quantity) {
                quantity -= resource[0]!.quantity
                totalTaken.push({ age: resource[0]!.age, quantity: resource[0]!.quantity })
                resource.shift()
            }
            if (quantity <= 0) break
        }

        return totalTaken
    }

    get(resource: ResourceName): number {
        this.getAvailableStorageForType('foodBasic')
        return this.resources[resource].reduce((acc, v) => acc + v.quantity, 0)
    }

    getAvailableStorageForType(resourceName: ResourceName) {
        const type = FOOD_RESOURCES.includes(resourceName) ? FOOD_RESOURCES : MATERIALS_RESOURCES
        const usedStorage = type.reduce(
            (acc, resource) =>
                acc + this.resources[resource].reduce((acc, unit) => acc + unit.quantity, 0),
            0,
        )
        return MAX_STORAGE - usedStorage
    }

    get hasPokemon() {
        return this.pokemon.length > 0
    }

    updateTileStats() {
        this.updateStatModifiers()
        for (const [stat, value] of Object.entries(this.stats) as [TileStatName, number][]) {
            const current = value
            const base = this.biome.stats[stat]
            const mod = this.statsModifiers[stat]
            const target = base + mod
            this.stats[stat] = incrementTowards(
                current,
                target,
                Math.abs(current - target) * STAT_CHANGE_RATE,
            )
        }
    }

    updateStatModifiers() {
        this.statsModifiers.vegetation =
            this.getTotalPokemonEfficiency('farming') - this.getTotalPokemonEfficiency('cut') * 2
        this.statsModifiers.smell =
            this.getTotalPokemonEfficiency('scent') -
            this.getTotalPokemonEfficiency('odor') -
            this.get('foodRotten') / 2
        this.statsModifiers.heat =
            this.getTotalPokemonEfficiency('heat') - this.getTotalPokemonEfficiency('cold')
        this.statsModifiers.brightness = this.getTotalPokemonEfficiency('light')
        this.statsModifiers.humidity = this.getTotalPokemonEfficiency('water')
        this.statsModifiers.hype = this.getTotalPokemonEfficiency('music')
    }

    getTotalPokemonEfficiency(type: SkillEfficiency) {
        return this.pokemon.reduce((acc, pokemon) => acc + pokemon.getEfficiency(type), 0)
    }
}
