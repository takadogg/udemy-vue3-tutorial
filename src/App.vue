<script setup lang="ts">
import { computed, ref, watch } from 'vue';

const lastName = ref('')
const firstName = ref('')

// const fullName = computed(() => {
//     return `${lastName.value} ${firstName.value}`
// })

const fullName = ref('')

watch(
    () => lastName.value,
    () => fullName.value = `${lastName.value} ${firstName.value}`
)
watch(
    () => firstName.value,
    () => fullName.value = `${lastName.value} ${firstName.value}`
)
</script>

<template>
    <input type="text" placeholder="名字" v-model="lastName">
    <input type="text" placeholder="氏名" v-model="firstName">

    <p>{{ fullName }}</p>
</template>

<style scoped>

</style>
