<script setup lang="ts">
import type { Pokemon } from '@/classes/Pokemon'
import { useGameStore } from '@/stores/game'
import { seededRandom } from '@/utils'

const props = defineProps<{ pokemon: Pokemon }>()
const game = useGameStore()

function handleDragstart() {
    game.draggedSpeciesId = props.pokemon.speciesId
}
const color = `oklch(0.8 0.15 ${seededRandom(props.pokemon.speciesId)() * 360})`
</script>

<template>
    <div
        class="pokemon"
        draggable="true"
        @dragstart="handleDragstart"
        @dragend="game.draggedSpeciesId = null"
        @mouseenter="game.debug = pokemon"
    >
        {{ pokemon.species.name }}
        {{ +pokemon.hunger.toFixed(2) }}
    </div>
</template>

<style scoped>
.pokemon {
    height: 45px;
    width: 45px;
    background-color: v-bind(color);
    border-radius: 10%;
}
</style>
