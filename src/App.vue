<script setup lang="ts">
import { computed, ref, watch } from 'vue';

const colors = ref([
    { name: 'Red'},
    { name: 'Green'},
    { name: 'Blue'},
])

watch (
    () => colors.value,
    () => {
        console.log('Update!')
    },
    { deep: true }
)

function onClick() {
    if (!colors.value[1]) return

    colors.value[1].name = 'White'
}
</script>

<template>
<ul>
    <li v-for="color in colors">
        {{ color.name }}
    </li>
</ul>
<button v-on:click="onClick">Click!</button>
</template>

<style scoped>

</style>
