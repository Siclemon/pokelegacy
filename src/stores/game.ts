import { Pokemon } from '@/classes/Pokemon'
import { Tile } from '@/classes/Tile'
import { BIOMES } from '@/data/biomes'
import type { BiomeName, SpeciesId } from '@/types'
import { defineStore } from 'pinia'
import { ref, watch } from 'vue'

export const useGameStore = defineStore('game', () => {
    const map = ref<Map<string, Tile>>(new Map())

    function createTile(x: number, y: number, biome: BiomeName) {
        map.value.set(toTileKey(x, y), new Tile(x, y, BIOMES[biome]))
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
            }, 1000);
        }
        else {
            clearInterval(gameLoopId)
        }
    })

    function tick() {
        tickTiles()
    }

    function tickTiles() {
        for (const tile of map.value.values()) tile.tick()
    }

    function updatePokemonSkillWeight(speciesId: SpeciesId, skillIndex: 0 | 1, newWeight: number) {
        const pokemon = findPokemon(speciesId)?.pokemon.find(poke => poke.speciesId === speciesId)
        if (!pokemon) return
        pokemon.updateSkillWeight(skillIndex, newWeight)
    }

    const debug = ref<Pokemon | Tile | null>(null)

    return { map, createTile, movePokemon, draggedSpeciesId, getTile, addPokemon, running, tick, debug, updatePokemonSkillWeight }
})
