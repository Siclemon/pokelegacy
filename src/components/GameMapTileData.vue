<script setup lang="ts">
import type { Tile } from '@/classes/Tile'
import ProgressBar from './ProgressBar.vue'

defineProps<{ tile: Tile }>()
const colors = {
    heat: 'red',
    brightness: 'gold',
    smell: 'lightsalmon',
    vegetation: 'lightgreen',
    hype: 'violet',
    humidity: 'aqua',
}
</script>

<template>
    <div class="tile__tooltip">
        <div class="tile__stats">
            <template
                v-for="(stat, key) in tile.stats"
                :key
            >
                {{ key[0]?.toUpperCase() + key.slice(1) }}
                <ProgressBar
                    :height="7"
                    :width="80"
                    :value="stat / 10"
                    :fill-color="[
                        { threshold: 0, color: '#888' },
                        { threshold: 1, color: colors[key] },
                    ]"
                    :is-color-fluid="true"
                />
                <ProgressBar
                    :height="2"
                    :width="80"
                    :value="tile.biome.stats[key] / 10"
                    :fill-color="colors[key]"
                />
            </template>
        </div>
        <div class="tile__resources">
            <template
                v-for="(resource, key) in tile.resources"
                :key
            >
                <div class="resource">
                    <ProgressBar
                        :height="80"
                        :width="10"
                        :value="tile.get(key) / 10"
                        :fill-color="'tomato'"
                    />
                    {{ key }}
                </div>
            </template>
        </div>
    </div>
</template>

<style scoped>
.tile__tooltip {
    background-color: #e9e5ea;
    padding: 8px;
    color: light;
    display: flex;
    gap: 10px;
}

.tile__resources {
    display: flex;
    align-self: start;

    .resource {
        display: flex;
        flex-direction: column;
        align-items: center;
        writing-mode: vertical-lr;
    }
}
</style>
