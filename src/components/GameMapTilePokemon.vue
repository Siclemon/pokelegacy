<script setup lang="ts">
import { Pokemon } from '@/classes/Pokemon'
import { useGameStore } from '@/stores/game'
import { seededRandom } from '@/utils'
import GameMapTilePokemonData from './GameMapTilePokemonData.vue'
import { ref } from 'vue'

const pokemon = defineModel<Pokemon>({ required: true, type: Pokemon })
const game = useGameStore()
const pokemonData = ref(false)
const tooltipId = `data${pokemon.value.speciesId}`

function handleDragstart() {
    game.draggedSpeciesId = pokemon.value.speciesId
}
const color = `oklch(0.8 0.15 ${seededRandom(pokemon.value.speciesId)() * 360})`
</script>

<template>
    <button
        class="pokemon"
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
}
</style>
