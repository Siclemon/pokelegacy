<script setup lang="ts">
defineProps<{ value: number }>()
</script>

<template>
    <div class="progress">
        <div class="progress__bar"></div>
    </div>
</template>

<style scoped>
.progress {
    background-color: #333;
    height: 5px;
    width: 120px;
    position: relative;

    .progress__bar {
        height: 100%;
        background-color: #88ff00;
        position: absolute;
        left: 0;
        bottom: 0;
        width: calc(100% * v-bind(value) / 100);
    }
}
</style>
