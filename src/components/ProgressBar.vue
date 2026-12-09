<script setup lang="ts">
const props = defineProps<{
    value: number
    height: number
    width: number
    fillColor: string
    backgroundColor?: string
}>()

const cssHeight = props.height + 'px'
const cssWidth = props.width + 'px'
</script>

<template>
    <div class="progress">
        <div
            class="progress__bar"
            :class="{ vertical: height > width }"
        ></div>
    </div>
</template>

<style scoped>
.progress {
    background-color: v-bind('backgroundColor ?? ' #333 '');
    height: v-bind(cssHeight);
    width: v-bind(cssWidth);
    position: relative;

    .progress__bar {
        height: 100%;
        width: calc(100% * v-bind(value));
        background-color: v-bind(fillColor);
        position: absolute;
        left: 0;
        bottom: 0;

        &.vertical {
            height: calc(100% * v-bind(value));
            width: 100%;
        }
    }
}
</style>
