<script setup lang="ts">
import { ref } from 'vue';

const message = ref("Hello Vue.js")

function clickHandler(event: Event) {
    message.value = message.value.split('').reverse().join('')
}
</script>

<template>
    <p v-once>{{ message }}</p>
    <p>{{ message }}</p>
    <button v-on:click="clickHandler">Click!</button>

</template>

<style scoped>

</style>
