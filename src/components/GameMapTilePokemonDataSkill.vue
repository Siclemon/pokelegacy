<script setup lang="ts">
import { Pokemon } from '@/classes/Pokemon'
import { useGameStore } from '@/stores/game'
import { ref, watch } from 'vue'

const game = useGameStore()
const props = defineProps<{ pokemon: Pokemon; skillIndex: 0 | 1 }>()
const value = ref<number>(props.pokemon.skillsWeights[props.skillIndex])
function onInput() {
    game.updatePokemonSkillWeight(props.pokemon.speciesId, props.skillIndex, value.value)
}

watch(
    () => props.pokemon.skillsWeights[props.skillIndex],
    () => {
        value.value = props.pokemon.skillsWeights[props.skillIndex]
    },
)
</script>

<template>
    <label
        :for="'skill' + skillIndex"
        class="pokemon__skill"
    >
        {{ pokemon.species.skills[props.skillIndex] }}
        <input
            type="range"
            :id="'skill' + skillIndex"
            min="0"
            max="1"
            step="0.01"
            v-model.number="value"
            @input="onInput"
        />
    </label>
</template>

<style scoped>
.pokemon__skill {
    display: flex;
    justify-content: space-between;
}
</style>
