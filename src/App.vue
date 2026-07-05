<script setup lang="ts">
import { ref } from 'vue';

const message = ref('hello, Vue.js!')
const count = ref(99)
const user = ref({
  lastName: 'Ito',
  firstName: 'Takaaki',
  prefecture: 'Kanagawa'
})
const colors = ref(['Red', 'Green', 'Blue'])
</script>

<template>
<p>{{ message }}</p>
<p>{{ count }}</p>
<p>{{ user.prefecture }}</p>
<p>{{ colors[1] }}</p>

</template>

<style scoped></style>
