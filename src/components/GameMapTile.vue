<script setup lang="ts">
import { Tile } from '@/classes/Tile'
import GameMapTilePokemon from './GameMapTilePokemon.vue'
import { computed, ref } from 'vue'
import { useGameStore } from '@/stores/game.ts'
import GameMapTileWildPokemon from './GameMapTileWildPokemon.vue'
import ProgressBar from './ProgressBar.vue'
import GameMapTileNewPokemon from './GameMapTileNewPokemon.vue'

const props = defineProps<{ tile: Tile }>()
const game = useGameStore()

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

const showWildPokemon = computed(
    () =>
        props.tile.wildPokemon &&
        props.tile.state.status === 'wild' &&
        props.tile.state.explored >= props.tile.wildPokemon.spawnThreshold,
)

const newPokemonId = computed(() => {
    if (
        !game.newPokemon ||
        game.newPokemon.tile.x != props.tile.x ||
        game.newPokemon.tile.y != props.tile.y
    )
        return null
    return game.newPokemon.speciesId
})
</script>

<template>
    <div
        class="tile"
        :class="{
            [tile.biome.name]: true,
            no: invalid,
            wild: tile.state.status === 'wild',
        }"
        @dragover="handleDragover"
        @drop.prevent="handleDrop"
        @dragenter="handleDragenter"
        @dragleave="handleDragleave"
        @mouseenter="game.debug = tile"
    >
        <div
            class="tile__resources"
            v-if="tile.state.status === 'explored'"
        >
            <ProgressBar
                :value="tile.gatherable / 10"
                :height="60"
                :width="10"
                fill-color="#81bd27"
            />
            <ProgressBar
                :value="tile.food / 10"
                :height="60"
                :width="10"
                fill-color="#d55524"
            />
        </div>
        <template v-if="tile.state.status === 'wild'">
            <ProgressBar
                v-if="tile.state.explored > 0"
                :value="tile.state.explored / 100"
                :height="5"
                :width="120"
                fill-color="#88ff00"
            />
            <GameMapTileWildPokemon
                v-if="showWildPokemon || tile.wildPokemon"
                :pokemon="tile.wildPokemon!"
                @mouseenter="game.debug = tile.wildPokemon!"
            />
        </template>
        <GameMapTileNewPokemon
            v-if="newPokemonId"
            :species-id="newPokemonId"
        />
        <div class="tile__pokemon">
            <GameMapTilePokemon
                v-for="pokemon in tile.pokemon"
                :key="pokemon.speciesId"
                :pokemon
            />
        </div>
    </div>
</template>

<style scoped>
.tile {
    height: 150px;
    width: 150px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    box-sizing: border-box;
    gap: 5px;
    padding: 3px;
    border: 1px solid #0001;
    grid-row: v-bind('tile.x + (1-game.minCoordinates.x)');
    grid-column: v-bind('tile.y + (1-game.minCoordinates.y)');
}

.tile__resources {
    height: 60px;
    display: flex;
    gap: 3px;
    align-self: end;
}

.tile__pokemon {
    display: flex;
    justify-content: start;
    gap: 3px;
}

.prairie {
    background-color: lightgreen;
}

.forest {
    background-color: green;
}

.wild {
    position: relative;
}

.wild::before {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    background-color: black;
    mix-blend-mode: hue;
    pointer-events: none;
}

.no {
    border: 2px solid red;
}
</style>
