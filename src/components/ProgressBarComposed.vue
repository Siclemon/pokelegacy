<script setup lang="ts">
import { computed } from 'vue'

const props = defineProps<{
    height: number
    width: number
    colors: { value: number; color: string }[]
    backgroundColor?: string
    reverseProgressDirection?: boolean
}>()

const cssHeight = computed(() => `${props.height}px`)
const cssWidth = computed(() => `${props.width}px`)
</script>

<template>
    <div
        class="progress-composed"
        :class="{ reverse: reverseProgressDirection }"
    >
        <div
            v-for="(color, i) in colors"
            :key="i"
            class="progress__bar"
            :class="{ vertical: height > width, reverse: reverseProgressDirection }"
            :style="`background:  ${color.color}; ${height > width ? 'height' : 'width'}: calc(100% * ${color.value})`"
        ></div>
    </div>
</template>

<style scoped>
.progress-composed {
    background: v-bind('backgroundColor ?? "#333"');
    height: v-bind(cssHeight);
    width: v-bind(cssWidth);
    position: relative;
    display: flex;

    &:not(:has(.vertical)) {
        &:not(.reverse) {
            flex-direction: row;
        }
        &.reverse {
            flex-direction: row-reverse;
        }
    }
    &:has(.vertical) {
        &:not(.reverse) {
            flex-direction: column-reverse;
        }
        &.reverse {
            flex-direction: column;
        }
    }

    .progress__bar {
        &.vertical {
            width: 100%;
        }
        &:not(.vertical) {
            height: 100%;
        }
    }
}
</style>
