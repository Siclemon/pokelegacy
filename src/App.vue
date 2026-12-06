<script setup lang="ts">
import GameMap from './components/GameMap.vue'
import { useGameStore } from './stores/game'

const game = useGameStore()

game.createTile(1, 1, 'prairie')
game.createTile(3, 2, 'forest')

for (let x = 1; x <= 3; x++)
    for (let y = 1; y <= 3; y++) game.createTile(x, y, Math.random() < 0.3 ? 'forest' : 'prairie')

game.addPokemon(420, 2, 2)
game.addPokemon(190, 1, 1)
game.addPokemon(532, 1, 1)
game.addPokemon(335, 1, 1)
</script>

<template>
    <GameMap />
</template>

<style scoped></style>
