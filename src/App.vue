<script setup lang="ts">
import GameMap from './components/GameMap.vue'
import { useGameStore } from './stores/game'

const game = useGameStore()

for (let x = 1; x <= 3; x++)
    for (let y = 1; y <= 3; y++)
        game.createTile(
            x,
            y,
            Math.random() < 0.3 ? 'forest' : 'prairie',
            Math.random() < 0.3 ? true : false,
        )

game.addPokemon(420, 2, 2)
game.addPokemon(190, 1, 1)
game.addPokemon(532, 1, 1)
game.addPokemon(335, 1, 1)
</script>

<template>
    <GameMap />
    <button @click="game.running = !game.running">{{ game.running ? 'ON' : 'OFF' }}</button>
    <button @click="game.tick">tick</button>
    <pre style="position: absolute; right: 100px; top: 0">{{ game.debug }}</pre>
</template>

<style scoped></style>
