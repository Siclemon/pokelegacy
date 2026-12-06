<script setup lang="ts">
import { useGameStore } from '@/stores/game'
import GameMapTile from './GameMapTile.vue'

const map = useGameStore().map
</script>

<template>
    <div class="map">
        <GameMapTile
            v-for="[key, tile] in map"
            :key="key"
            :tile
        />
    </div>
</template>

<style scoped>
.map {
    border: 2px black solid;
    width: fit-content;
    height: fit-content;
    display: grid;
    grid-auto-rows: 150px;
    grid-auto-columns: 150px;
}
</style>
