import { Tile } from '@/classes/Tile'
import { BIOMES } from '@/data/biomes'
import type { SPECIES } from '@/data/species'
import type { BiomeName, SpeciesId } from '@/types'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useGameStore = defineStore('game', () => {
    const map = ref<Map<string, Tile>>(new Map())

    function createTile(x: number, y: number, biome: BiomeName) {
        map.value.set(toTileKey(x, y), new Tile(x, y, BIOMES[biome]))
    }

    function toTileKey(x: number, y: number): string {
        return `${x},${y}`
    }

    const draggedPokemon = ref<SpeciesId | null>(null)

    function movePokemon(id: keyof typeof SPECIES, x: number, y: number) {
        const newTile = map.value.get(toTileKey(x, y))
        if (!newTile || !newTile.canAcceptPokemon(id)) return
        const oldTile = map.value.get(findPokemon(id))
        if (!oldTile) return
        const pokemonIndex = oldTile.pokemon.findIndex((poke) => poke.id === id)
        if (pokemonIndex === -1) return
        const pokemon = oldTile.pokemon.splice(pokemonIndex, 1)[0]
        if (!pokemon) return
        newTile.pokemon.push(pokemon)
    }

    function findPokemon(id: keyof typeof SPECIES): string {
        for (const [key, tile] of map.value)
            if (tile.pokemon.some((pokemon) => pokemon.id === id)) return key
        return '1,1'
    }
    return { map, createTile, movePokemon, draggedPokemon }
})
