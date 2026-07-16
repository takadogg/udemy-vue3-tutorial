<script setup lang="ts">
import { ref } from 'vue';

const message = ref("Hello Vue.js")

</script>

<template>
    
    <p v-pre>{{ message }}</p>

</template>

<style scoped>

</style>
