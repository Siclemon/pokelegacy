<script setup lang="ts">
import { Pokemon } from '@/classes/Pokemon'
import { useGameStore } from '@/stores/game'
import { seededRandom } from '@/utils'
import GameMapTilePokemonData from './GameMapTilePokemonData.vue'

const props = defineProps<{ pokemon: Pokemon }>()
const game = useGameStore()
const tooltipId = `data${props.pokemon.speciesId}`

function handleDragstart() {
    game.draggedSpeciesId = props.pokemon.speciesId
}
const color = `oklch(0.8 0.15 ${seededRandom(props.pokemon.speciesId)() * 360})`
</script>

<template>
    <button
        class="pokemon"
        :class="{ hungry: pokemon.hunger >= 0.9 }"
        draggable="true"
        @dragstart="handleDragstart"
        @dragend="game.draggedSpeciesId = null"
        @mouseenter="game.debug = pokemon"
        :popovertarget="tooltipId"
    >
        {{ pokemon.species.name }}
        {{ +pokemon.hunger.toFixed(2) }}
    </button>
    <GameMapTilePokemonData
        :pokemon
        :id="tooltipId"
        :value="pokemon.skillsWeights[0]"
        :skill-index="0"
    />
</template>

<style scoped>
.pokemon {
    height: 45px;
    width: 45px;
    background-color: v-bind(color);
    border-radius: 10%;
    border: none;
    text-align: left;
    position: relative;
}

.hungry {
    rotate: 180deg;
}
</style>
