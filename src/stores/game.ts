import { Pokemon } from '@/classes/Pokemon'
import { Tile } from '@/classes/Tile'
import { BIOMES } from '@/data/biomes'
import type { BiomeName, SpeciesId } from '@/types'
import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useGameStore = defineStore('game', () => {
    const map = ref<Map<string, Tile>>(new Map())

    function createTile(x: number, y: number, biome: BiomeName, wild: boolean) {
        map.value.set(toTileKey(x, y), new Tile(x, y, BIOMES[biome], wild))
    }

    function toTileKey(x: number, y: number): string {
        return `${x},${y}`
    }

    function getTile(x: number, y: number): Tile | undefined {
        return map.value.get(toTileKey(x, y))
    }

    const draggedSpeciesId = ref<SpeciesId | null>(null)

    function movePokemon(speciesId: SpeciesId, x: number, y: number) {
        const newTile = getTile(x, y)
        if (!newTile || !newTile.canAcceptPokemon(speciesId)) return
        const oldTile = findPokemon(speciesId)
        if (!oldTile) return
        const pokemon = oldTile.removePokemon(speciesId)
        if (!pokemon) return
        newTile.pokemon.push(pokemon)
    }

    function findPokemon(speciesId: SpeciesId): Tile | undefined {
        for (const tile of map.value.values())
            if (tile.pokemon.some((pokemon) => pokemon.speciesId === speciesId)) return tile
        return undefined
    }

    function addPokemon(speciesId: SpeciesId, x: number, y: number) {
        const destination = getTile(x, y)
        if (!destination || !destination.canAcceptPokemon(speciesId) || findPokemon(speciesId))
            return
        destination.pokemon.push(new Pokemon(speciesId))
    }

    const running = ref<boolean>()
    let gameLoopId = 0

    watch(running, () => {
        if (running.value) {
            gameLoopId = window.setInterval(() => {
                tick()
            }, 1000)
        } else {
            clearInterval(gameLoopId)
        }
    })

    function tick() {
        tickTiles()
        feedAllPokemon()
    }

    function tickTiles() {
        for (const tile of map.value.values()) tile.tick()
    }

    function feedAllPokemon() {
        const stillHungry: { pokemon: Pokemon; tile: Tile }[] = []
        for (const tile of map.value.values())
            for (const pokemon of tile.pokemon) {
                const needed = pokemon.eat
                const eaten = pokemon.feed(tile.useResource('food', needed))
                if (eaten < needed) stillHungry.push({ pokemon, tile })
            }

        for (const hungry of stillHungry) {
            const pokemon = hungry.pokemon
            let needed = pokemon.eat
            const neighboringTiles = getNeighbors(hungry.tile)
            for (const neighboringTile of neighboringTiles) {
                const eaten = pokemon.feed(neighboringTile.useResource('food', needed))
                needed -= eaten
                if (needed <= 0) break
            }
        }
    }

    function getNeighbors(tile: Tile): Tile[] {
        const neighbors: Tile[] = []
        const { x, y } = tile
        const neighborsOffsets = [
            { x: -1, y: 0 },
            { x: +1, y: 0 },
            { x: 0, y: -1 },
            { x: 0, y: +1 },
        ]
        for (const nb of neighborsOffsets) {
            const neighbor: Tile | undefined = getTile(x + nb.x, y + nb.y)
            if (!neighbor) continue
            neighbors.push(neighbor)
        }
        return neighbors
    }

    function updatePokemonSkillWeight(speciesId: SpeciesId, skillIndex: 0 | 1, newWeight: number) {
        const pokemon = findPokemon(speciesId)?.pokemon.find((poke) => poke.speciesId === speciesId)
        if (!pokemon) return
        pokemon.updateSkillWeight(skillIndex, newWeight)
    }

    const debug = ref<Pokemon | Tile | null>(null)

    return {
        map,
        createTile,
        movePokemon,
        draggedSpeciesId,
        getTile,
        addPokemon,
        running,
        tick,
        debug,
        updatePokemonSkillWeight,
    }
})
