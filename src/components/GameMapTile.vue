<script setup lang="ts">
import { Tile } from '@/classes/Tile'
import GameMapTilePokemon from './GameMapTilePokemon.vue'
import { computed, ref } from 'vue'
import { useGameStore } from '@/stores/game.ts'
import { reduceEachLeadingCommentRange } from 'typescript'
import { acceptHMRUpdate } from 'pinia'

const props = defineProps<{ tile: Tile }>()
const game = useGameStore()

const position = computed(() => `grid-row: ${props.tile.y}; grid-column: ${props.tile.x}`)
const invalid = ref(false)

function handleDrop() {
    const draggedSpeciesId = game.draggedSpeciesId
    if (!draggedSpeciesId) return
    game.movePokemon(draggedSpeciesId, props.tile.x, props.tile.y)
    game.draggedSpeciesId = null
    invalid.value = false
}

function handleDragenter() {
    const draggedSpeciesId = game.draggedSpeciesId
    invalid.value =
        draggedSpeciesId !== null &&
        !props.tile.canAcceptPokemon(draggedSpeciesId) &&
        !props.tile.hasSpecies(draggedSpeciesId)
}

function handleDragleave(event: DragEvent) {
    const tile = event.currentTarget
    const related = event.relatedTarget
    if (tile instanceof HTMLElement && related instanceof HTMLElement && tile.contains(related))
        return
    invalid.value = false
}

function handleDragover(event: DragEvent) {
    if (!invalid.value) event.preventDefault()
}
</script>

<template>
    <div
        class="tile"
        :class="{
            [tile.biome.name]: true,
            no: invalid,
        }"
        :style="position"
        @dragover="handleDragover"
        @drop.prevent="handleDrop"
        @dragenter="handleDragenter"
        @dragleave="handleDragleave"
    >
        <GameMapTilePokemon
            v-for="pokemon in tile.pokemon"
            :key="pokemon.speciesId"
            :pokemon
        />
        <div style="width: 100%">gatherable: {{ +tile.gatherable.toFixed(2) }}</div>
        <div style="width: 100%">
            food: {{ +tile.resources.food.reduce((acc, v) => acc + v.quantity, 0).toFixed(2) }}
        </div>
    </div>
</template>

<style scoped>
.tile {
    height: 150px;
    width: 150px;
    display: flex;
    flex-wrap: wrap;
    box-sizing: border-box;
    gap: 5px;
    border: 1px solid #0001;
}

.prairie {
    background-color: lightgreen;
}

.forest {
    background-color: green;
}

.no {
    border: 2px solid red;
}
</style>
