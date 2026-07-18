<script setup lang="ts">
import { ref } from 'vue';

const counter = ref(0)

function onClick(event: Event) {
    counter.value++
    console.log(event)
    const target = event.target as HTMLButtonElement
    console.log(target)
    console.log(target.tagName)
    console.log(target.innerHTML)
    console.log(target.type)
    console.log(target.id)
}
</script>

<template>
<button v-on:click="onClick">Click!</button>
<p>{{ counter }}</p>

</template>

<style scoped>

</style>
