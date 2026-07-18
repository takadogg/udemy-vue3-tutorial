<script setup lang="ts">
import { ref } from 'vue';

const counter = ref(0)
const message = ref('')

function onClick(event: Event, value: string) {
    console.log(message)
    message.value = value

    console.log(event)
}
</script>

<template>
<button v-on:click="onClick($event, 'Vue.js')">Click!</button>
<p>{{ message }}</p>

</template>

<style scoped>

</style>
