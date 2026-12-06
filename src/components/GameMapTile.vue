<script setup lang="ts">
import { Tile } from '@/classes/Tile'
import GameMapTilePokemon from './GameMapTilePokemon.vue'
import { computed, ref } from 'vue'
import { useGameStore } from '@/stores/game.ts'

const props = defineProps<{ tile: Tile }>()
const game = useGameStore()

const position = computed(() => `grid-row: ${props.tile.y}; grid-column: ${props.tile.x}`)
const invalid = ref(false)

function handleDrop() {
    const draggedPokemon = game.draggedPokemon
    if (!draggedPokemon) return
    game.movePokemon(draggedPokemon, props.tile.x, props.tile.y)
    game.draggedPokemon = null
    invalid.value = false
}

function handleDragenter() {
    const draggedPokemon = game.draggedPokemon
    // if (!draggedPokemon) return
    // if (!props.tile.canAcceptPokemon(draggedPokemon) && !props.tile.hasSpecies(draggedPokemon)) {
    //     invalid.value = true
    //     console.log('nononon')
    // }
    invalid.value =
        draggedPokemon !== null &&
        !props.tile.canAcceptPokemon(draggedPokemon) &&
        !props.tile.hasSpecies(draggedPokemon)
}
function handleDragleave(event: DragEvent) {
    const tile = event.currentTarget
    const related = event.relatedTarget
    if (tile instanceof HTMLElement && related instanceof HTMLElement && tile.contains(related))
        return
    invalid.value = false
}
</script>

<template>
    <div
        class="tile"
        :class="tile.biome.name + ' ' + (invalid ? 'no' : '')"
        :style="position"
        @dragover.prevent
        @drop.prevent="handleDrop"
        @dragenter="handleDragenter"
        @dragleave="handleDragleave"
    >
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
    display: flex;
    flex-wrap: wrap;
    box-sizing: border-box;
    gap: 5px;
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
