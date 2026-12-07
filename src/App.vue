<script setup lang="ts">
import GameMap from './components/GameMap.vue'
import { useGameStore } from './stores/game'

const game = useGameStore()

for (let x = 1; x <= 3; x++)
    for (let y = 1; y <= 3; y++) game.createTile(x, y, Math.random() < 0.0 ? 'forest' : 'prairie')

game.addPokemon(420, 2, 2)
game.addPokemon(190, 1, 1)
game.addPokemon(532, 1, 1)
game.addPokemon(335, 1, 1)
</script>

<template>
    <GameMap />
    <button @click="game.running = !game.running">loop</button>
    <button @click="game.tick">tick</button>
</template>

<style scoped></style>
