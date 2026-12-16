<script setup lang="ts">
import { Tile } from '@/classes/Tile'
import GameMapTilePokemon from './GameMapTilePokemon.vue'
import { computed, ref } from 'vue'
import { useGameStore } from '@/stores/game.ts'
import GameMapTileWildPokemon from './GameMapTileWildPokemon.vue'
import ProgressBar from './ProgressBar.vue'
import GameMapTileNewPokemon from './GameMapTileNewPokemon.vue'
import GameMapTileData from './GameMapTileData.vue'
import ProgressBarComposed from './ProgressBarComposed.vue'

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

function pickDestination() {
    game.pickRouteDestination(props.tile)
}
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
                :height="50"
                :width="10"
                fill-color="#81bd27"
            />
            <ProgressBarComposed
                :height="50"
                :width="10"
                :colors="[
                    { value: tile.get('foodRotten') / 10, color: 'saddlebrown' },
                    { value: tile.get('foodBasic') / 10, color: 'orange' },
                    { value: tile.get('foodCooked') / 10, color: 'gold' },
                ]"
            />
            <ProgressBarComposed
                :height="50"
                :width="10"
                :colors="[
                    { value: tile.get('wood') / 10, color: 'saddlebrown' },
                    { value: tile.get('stone') / 10, color: 'grey' },
                ]"
            />
        </div>
        <template v-if="tile.state.status === 'wild'">
            <ProgressBar
                v-if="tile.state.explored > 0"
                :value="tile.state.explored / 100"
                :height="5"
                :width="120"
                fill-color="#88ff00"
                class="exploration_bar"
            />
            <GameMapTileWildPokemon
                v-if="showWildPokemon || tile.wildPokemon"
                :pokemon="tile.wildPokemon!"
                @mouseenter="game.debug = tile.wildPokemon!"
                class="center"
            />
        </template>
        <GameMapTileNewPokemon
            v-if="newPokemonId"
            :species-id="newPokemonId"
            class="tile__new_pokemon center"
        />
        <div class="tile__pokemon">
            <GameMapTilePokemon
                v-for="pokemon in tile.pokemon"
                :key="pokemon.speciesId"
                :pokemon
            />
        </div>
        <GameMapTileData
            :tile
            class="tooltip"
        ></GameMapTileData>
        <button
            v-if="tile.clickable"
            type="button"
            class="transport-destination"
            @click="pickDestination"
        >
            ↓
        </button>
    </div>
</template>

<style scoped>
.transport-destination {
    height: 96%;
    width: 96%;
    position: absolute;
    top: 2%;
    left: 2%;
    font-size: 2.5rem;
    background-color: #4ab3f0;
    border: none;
    cursor: pointer;

    &:hover {
        background-color: #3a95ca;
    }
}
.tooltip {
    display: flex;
    visibility: hidden;
    position: absolute;
    left: 90%;
    bottom: 90%;
    z-index: 1;
    transition:
        opacity 0.2s,
        visibility 0.2s;
    opacity: 0;
}
.tile:not(.wild):hover:not(:has(*:not(.tile__pokemon):hover)) .tooltip,
.tooltip:hover {
    visibility: visible;
    opacity: 1;
    transition-delay: 0.3s;
}
.tile {
    position: relative;
    height: 150px;
    width: 150px;
    display: grid;
    grid-template:
        '. . res' 50px
        '. center .' auto
        'pokes pokes pokes' auto/ 1fr 1fr 1fr;
    box-sizing: border-box;
    column-gap: 5px;
    padding: 3px;
    border: 1px solid #0001;
    grid-row: v-bind('tile.x + (1-game.minCoordinates.x)');
    grid-column: v-bind('tile.y + (1-game.minCoordinates.y)');
}

.tile__resources {
    height: 60px;
    display: flex;
    gap: 3px;
    align-self: start;
    justify-self: end;
    grid-area: res;
}

.tile__pokemon {
    display: flex;
    justify-content: start;
    gap: 3px;
    align-self: end;
    grid-area: pokes;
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

.center {
    grid-area: center;
    align-self: center;
    justify-self: center;
}

.exploration_bar {
    grid-column: span 3;
    justify-self: center;
}

.no {
    border: 2px solid red;
}
</style>
