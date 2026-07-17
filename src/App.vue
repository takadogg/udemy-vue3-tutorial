<script setup lang="ts">
import { computed, ref, watch } from 'vue';

const km = ref<number>(0)
const m = ref<number>(0)

watch(
    () => km.value,
    () => {
        m.value = km.value * 1000
    }
)
watch(
    () => m.value,
    () => {
        km.value = m.value / 1000
    }
)
</script>

<template>
    <input type="text" v-model="km">km</input><br>
    <input type="text" v-model="m">m</input>
</template>

<style scoped>

</style>
