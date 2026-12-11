<script setup lang="ts">
import GameMapTileNewPokemonPopup from './GameMapTileNewPokemonPopup.vue'
import type { SpeciesId } from '@/types.ts'
import { SPECIES } from '@/data/species.ts'

const props = defineProps<{ speciesId: SpeciesId }>()
const tooltipId = `new-${props.speciesId}`

const silhouette = `url('/src/assets/images/pokemon/silhouettes/${SPECIES[props.speciesId].body}.png')`
</script>

<template>
    <div>
        <button
            class="pokemon"
            :popovertarget="tooltipId"
        ></button>
        <GameMapTileNewPokemonPopup
            :species-id="speciesId"
            :id="tooltipId"
            popover="auto"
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
    background-image: v-bind('silhouette');
    background-position: center;
    background-size: 100%;
    background-repeat: no-repeat;
    animation: flailing 0.3s infinite alternate linear;

    &:hover {
        background-color: #2222;
    }
}

@keyframes flailing {
    from {
        rotate: 10deg;
        transform-origin: 50% 80%;
    }
    to {
        rotate: -10deg;
        transform-origin: 50% 80%;
    }
}
</style>
