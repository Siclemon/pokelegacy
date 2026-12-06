<script setup lang="ts">
import { Pokemon } from './classes/Pokemon.ts'
import GameMap from './components/GameMap.vue'
import { useGameStore } from './stores/game'

const game = useGameStore()

game.createTile(1, 1, 'prairie')
game.createTile(3, 2, 'forest')

for (let x = 1; x <= 3; x++)
    for (let y = 1; y <= 3; y++) game.createTile(x, y, Math.random() < 0.3 ? 'forest' : 'prairie')

const poke = new Pokemon(420)
console.log(poke.species)
game.map.get('2,2')?.pokemon.push(poke)
game.map.get('1,1')?.pokemon.push(new Pokemon(190))
game.map.get('1,1')?.pokemon.push(new Pokemon(532))
game.map.get('1,1')?.pokemon.push(new Pokemon(335))
</script>

<template>
    <GameMap />
</template>

<style scoped></style>
