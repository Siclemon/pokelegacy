<script setup lang="ts">
import type { WildPokemon } from '@/classes/WildPokemon'
import { seededRandom } from '@/utils'
import { computed } from 'vue'

const props = defineProps<{ pokemon: WildPokemon }>()
const health = computed(
    () => `oklch(0.56 0.18 ${(125 * props.pokemon.health) / props.pokemon.maxHealth + 18})`,
)
const sprite = computed(() => `url('/src/assets/images/pokemon/${props.pokemon.speciesId}.png')`)
</script>

<template>
    <div class="wild__health">
        <div class="wild__health--bar"></div>
    </div>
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

.wild__health {
    width: 45px;
    height: 5px;
    background-color: #333;
    position: relative;

    .wild__health--bar {
        background-color: v-bind(health);
        position: absolute;
        left: 0;
        bottom: 0;
        height: 100%;
        width: calc(100% * v-bind('pokemon.health / pokemon.maxHealth'));
    }
}
</style>
