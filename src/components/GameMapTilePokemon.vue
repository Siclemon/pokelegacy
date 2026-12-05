<script setup lang="ts">
import type { Pokemon } from '@/classes/Pokemon'

const props = defineProps<{ pokemon: Pokemon }>()

function handleDragstart(event: DragEvent) {
    event.dataTransfer?.setData('pokeId', props.pokemon.id + '')
}
</script>

<template>
    <div
        class="pokemon"
        draggable
        @dragstart="handleDragstart"
    ></div>
</template>

<style scoped>
.pokemon {
    height: 50px;
    width: 50px;
    background-color: sandybrown;
}
</style>
