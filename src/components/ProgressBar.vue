<script setup lang="ts">
import type { Threshold } from '@/types'
import { progress } from '@/utils'
import { computed } from 'vue'

const props = defineProps<{
    value: number
    height: number
    width: number
    fillColor: string | Threshold[]
    backgroundColor?: string
    reverseProgressDirection?: boolean
    isColorFluid?: boolean
}>()

const cssHeight = computed(() => `${props.height}px`)
const cssWidth = computed(() => `${props.width}px`)

function validateThresholds(thresholds: Threshold[]) {
    if (!thresholds.length) throw new Error('Empty thresholds array')
    if (thresholds[0]?.threshold) throw new Error('Missing starting threshold')
    if (thresholds[thresholds.length - 1]?.threshold != 1 && props.isColorFluid)
        throw new Error("Last threshold should be '1'")
}

function getCurrentThresholds(thresholds: Threshold[]): [Threshold, Threshold] {
    let previous = thresholds[0]
    const next = thresholds.find((th) => {
        if (th.threshold >= props.value && th.threshold) {
            return true
        } else previous = th
    })
    return [previous!, next!]
}

const dynamicColor = computed(() => {
    if (typeof props.fillColor === 'string') return props.fillColor
    const [previous, next] = getCurrentThresholds(sortedThresholds.value)
    if (props.isColorFluid) {
        const progressPercentage = progress(previous.threshold, props.value, next.threshold) * 100
        return `color-mix(in oklch, ${previous.color} ${100 - progressPercentage}%, ${next.color} ${progressPercentage}%)`
    }
    return previous.color
})

const sortedThresholds = computed(() => {
    if (typeof props.fillColor === 'string')
        throw new TypeError('Unexpected string when sorting thresholds')
    const sorted = [...props.fillColor].sort((a, b) => a.threshold - b.threshold)
    validateThresholds(sorted)
    return sorted
})
</script>

<template>
    <div class="progress">
        <div
            class="progress__bar"
            :class="{ vertical: height > width, reverse: reverseProgressDirection }"
        ></div>
    </div>
</template>

<style scoped>
.progress {
    background: v-bind('backgroundColor ?? "#333"');
    height: v-bind(cssHeight);
    width: v-bind(cssWidth);
    position: relative;

    .progress__bar {
        height: 100%;
        width: calc(100% * v-bind(value));
        background-color: v-bind(dynamicColor);
        position: absolute;

        &:not(.reverse) {
            left: 0;
            bottom: 0;
        }

        &.reverse {
            top: 0;
            right: 0;
        }

        &.vertical {
            height: calc(100% * v-bind(value));
            width: 100%;
        }
    }
}
</style>
