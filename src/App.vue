<script setup lang="ts">
import { TrackOpTypes } from 'vue'
import GameMap from './components/GameMap.vue'
import { useGameStore } from './stores/game'

const game = useGameStore()

for (let x = 1; x <= 2; x++)
    for (let y = 1; y <= 2; y++)
        game.createTile(x, y, Math.random() < 0.3 ? 'forest' : 'prairie', false)

game.generateBorderTiles()

game.addPokemon(420, 2, 2)
game.addPokemon(190, 1, 1)
game.addPokemon(532, 1, 1)
game.addPokemon(335, 1, 1)
</script>

<template>
    <GameMap />
    <button @click="game.running = !game.running">{{ game.running ? 'ON' : 'OFF' }}</button>
    <button @click="game.tick">tick</button>
    <button @click="for (let i = 0; i < 10; i++) game.tick()">tick * 10</button>
    <pre style="position: absolute; right: 100px; top: 0">{{ game.debug }}</pre>
</template>

<style scoped></style>
