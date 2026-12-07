<script setup lang="ts">
import { Pokemon } from '@/classes/Pokemon'
import GameMapTilePokemonDataSkill from './GameMapTilePokemonDataSkill.vue'

const props = defineProps<{ pokemon: Pokemon }>()
</script>

<template>
    <div
        class="pokemon__data"
        popover="auto"
    >
        <div class="pokemon__name">
            #{{ pokemon.speciesId }} {{ pokemon.species.name }} - lvl.{{ pokemon.level }}
        </div>
        {{ pokemon.species.ability }}
        <div class="pokemon__skills">
            <GameMapTilePokemonDataSkill
                :pokemon
                :skill-index="0"
            />
            <GameMapTilePokemonDataSkill
                :pokemon
                :skill-index="1"
            />
        </div>
    </div>
</template>

<style scoped>
.pokemon__data {
    position-area: top right;
    background-color: #eee;
}

.pokemon__name {
    padding: 4px;
    background-color: #d9e2e8;
}

.pokemon__skills {
    display: flex;
    flex-direction: column;
    padding: 4px;
    background-color: #d9e2e8;
}
</style>
