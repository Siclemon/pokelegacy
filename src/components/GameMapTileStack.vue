<script setup lang="ts">
const props = defineProps<{ value: number; type: 'food' | 'gatherable' }>()
let color = ''
switch (props.type) {
    case 'food':
        color = '#d55524'
        break
    case 'gatherable':
        color = '#81bd27'
        break
}
</script>

<template>
    <div class="progress">
        <div class="progress__bar"></div>
    </div>
</template>

<style scoped>
.progress {
    background-color: #333;
    height: 100%;
    width: 10px;
    position: relative;

    .progress__bar {
        width: 100%;
        background-color: v-bind(color);
        position: absolute;
        left: 0;
        bottom: 0;
        height: calc(100% * v-bind(value) / 10);
    }
}
</style>
