<script setup lang="ts">
import { ref } from 'vue';

const message = ref('')
function clickHandler() {
    message.value = new Date().toLocaleTimeString()
}
</script>

<template>
    <button v-on:click.once="clickHandler">
        Now
    </button>
    <p>{{ message }}</p>
</template>

<style scoped>

</style>
