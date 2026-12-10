<script setup lang="ts">
import { Pokemon } from '@/classes/Pokemon'
import { useGameStore } from '@/stores/game'
import { seededRandom } from '@/utils'
import GameMapTilePokemonData from './GameMapTilePokemonData.vue'
import { computed } from 'vue'

const props = defineProps<{ pokemon: Pokemon }>()
const game = useGameStore()
const tooltipId = `data${props.pokemon.speciesId}`

function handleDragstart() {
    game.draggedSpeciesId = props.pokemon.speciesId
}
const color = `oklch(0.8 0.15 ${seededRandom(props.pokemon.speciesId)() * 360})`

const sprite = computed(() => `url('/src/assets/images/pokemon/${props.pokemon.speciesId}.png')`)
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
        <!-- {{ pokemon.species.name }}
        {{ +pokemon.hunger.toFixed(2) }} -->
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
    /* background-color: v-bind(color); */
    background: none;
    border-radius: 10%;
    border: none;
    text-align: left;
    position: relative;
    background-image: v-bind('sprite');
    background-position: center;
    background-size: 150%;
}

.hungry {
    rotate: 180deg;
}
</style>
