import { Tile } from '@/classes/Tile'
import { BIOMES } from '@/data/biomes'
import type { SPECIES } from '@/data/species'
import type { BiomeName } from '@/types'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useGameStore = defineStore('game', () => {
    const map = ref<Map<string, Tile>>(new Map())

    function createTile(x: number, y: number, biome: BiomeName) {
        map.value.set(`${x},${y}`, new Tile(x, y, BIOMES[biome]))
    }

    function movePokemon(id: keyof typeof SPECIES, x: number, y: number) {
        const newTile = map.value.get(`${x},${y}`)
        if (newTile?.pokemon.length === 3) return
        const oldTile = map.value.get(findPokemon(id))
    }

    function findPokemon(id: keyof typeof SPECIES): string {
        for (const [key, tile] of map.value)
            if (tile.pokemon.some((pokemon) => pokemon.id === id)) return key
        return '1,1'
    }
    return { map, createTile }
})
