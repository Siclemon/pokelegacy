<script setup lang="ts">
import { SPECIES } from '@/data/species'
import { useGameStore } from '@/stores/game'
import type { SpeciesId } from '@/types'

const game = useGameStore()
const props = defineProps<{ speciesId: SpeciesId }>()
const species = SPECIES[props.speciesId]
</script>

<template>
    <div class="popup">
        {{ species.name }}
        <div class="info">
            <img
                :src="`/src/assets/images/pokemon/${speciesId}.png`"
                alt=""
            />
            <ul>
                <li>{{ species.skills[0] }}</li>
                <li>{{ species.skills[1] }}</li>
                <li>{{ species.ability }}</li>
            </ul>
        </div>
        <button
            @click="game.acceptNewPokemon()"
            :disabled="!game.newPokemon?.tile.hasRoom"
        >
            Welcome to the colony
        </button>
        <button @click="game.rejectNewPokemon()">fuck off</button>
    </div>
</template>

<style scoped>
.popup {
    position-area: top right;
    text-align: center;
}

.info {
    display: flex;
    text-align: start;

    ul {
        padding: 0;
    }
}
</style>
