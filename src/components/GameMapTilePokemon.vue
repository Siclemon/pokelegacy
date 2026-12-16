<script setup lang="ts">
import { Pokemon } from '@/classes/Pokemon'
import { useGameStore } from '@/stores/game'
import GameMapTilePokemonData from './GameMapTilePokemonData.vue'
import { computed } from 'vue'

const props = defineProps<{ pokemon: Pokemon }>()
const game = useGameStore()
const tooltipId = `data${props.pokemon.speciesId}`

function handleDragstart() {
    game.draggedSpeciesId = props.pokemon.speciesId
}

const sprite = computed(() => `url('/src/assets/images/pokemon/${props.pokemon.speciesId}.png')`)

function closeTooltip() {
    document.getElementById(tooltipId)?.hidePopover()
}
</script>

<template>
    <div>
        <button
            class="pokemon"
            :class="{ hungry: pokemon.hunger >= 0.9 }"
            draggable="true"
            @dragstart="handleDragstart"
            @dragend="game.draggedSpeciesId = null"
            @mouseenter="game.debug = pokemon"
            :popovertarget="tooltipId"
        ></button>
        <GameMapTilePokemonData
            :pokemon
            :id="tooltipId"
            popover="auto"
            @close="closeTooltip"
        />
    </div>
</template>

<style scoped>
.pokemon {
    height: 45px;
    width: 45px;
    background: none;
    border-radius: 10%;
    border: none;
    text-align: left;
    position: relative;
    background-image: v-bind('sprite');
    background-position: center;
    background-size: 150%;

    &:hover {
        background-color: #2222;
    }
}

.hungry {
    rotate: 180deg;
}
</style>
