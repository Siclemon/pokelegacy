<script setup lang="ts">
import type { WildPokemon } from '@/classes/WildPokemon'
import { seededRandom } from '@/utils'
import { computed } from 'vue'
import ProgressBar from './ProgressBar.vue'

const props = defineProps<{ pokemon: WildPokemon }>()
const health = computed(
    () => `oklch(0.56 0.18 ${(125 * props.pokemon.health) / props.pokemon.maxHealth + 18})`,
)
const sprite = computed(() => `url('/src/assets/images/pokemon/${props.pokemon.speciesId}.png')`)
</script>

<template>
    <ProgressBar
        :value="pokemon.health / pokemon.maxHealth"
        :width="45"
        :height="5"
        :fill-color="[
            { threshold: 1, color: 'green' },
            { threshold: 0.5, color: 'yellow' },
            { threshold: 0, color: 'darkred' },
        ]"
        :is-color-fluid="true"
    />
    <div class="wild-pokemon"></div>
</template>

<style scoped>
.wild-pokemon {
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
}
</style>
