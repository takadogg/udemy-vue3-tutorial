<script setup lang="ts">
import { ref } from 'vue';

const message = ref('Hello <span style="color:red;">Vue.js</span>')

</script>

<template>
    <p>{{ message }}</p>
    <p v-html="message"></p>

</template>

<style scoped>

</style>
