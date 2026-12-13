<script setup lang="ts">
import { SPECIES } from '@/data/species'
import { useGameStore } from '@/stores/game'
import type { SpeciesId } from '@/types'

const game = useGameStore()
const props = defineProps<{ speciesId: SpeciesId }>()
const species = SPECIES[props.speciesId]
</script>

<template>
    <div>
        {{ species.name }}
        <img
            :src="`/src/assets/images/pokemon/${speciesId}.png`"
            alt=""
        />
        <button
            @click="game.acceptNewPokemon()"
            :disabled="!game.newPokemon?.tile.hasRoom"
        >
            ok
        </button>
        <button @click="game.rejectNewPokemon()">no</button>
    </div>
</template>

<style scoped>
div {
    position-area: top right;
}
</style>
