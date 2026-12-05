<script setup lang="ts">
import { Tile } from '@/classes/Tile'
import GameMapTilePokemon from './GameMapTilePokemon.vue'
import { computed } from 'vue'

const props = defineProps<{ tile: Tile }>()

const position = computed(() => `grid-row: ${props.tile.y}; grid-column: ${props.tile.x}`)

function handleDrop(event: DragEvent) {
    const poke = event.dataTransfer?.getData('pokeId')
    console.log(poke)
}
</script>

<template>
    <div
        class="tile"
        :class="tile.biome.name"
        :style="position"
        @dragover.prevent
        @drop.prevent="handleDrop"
    >
        {{ tile.biome.name }}
        <GameMapTilePokemon
            v-for="pokemon in tile.pokemon"
            :key="pokemon.id"
            :pokemon
        />
    </div>
</template>

<style scoped>
.tile {
    height: 150px;
    width: 150px;
}

.prairie {
    background-color: lightgreen;
}

.forest {
    background-color: green;
}
</style>
