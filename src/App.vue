<script setup lang="ts">
import { ref } from 'vue';

// const largeClass = 'large'
// const dangerClass = 'text-danger'

// const classObject = {
//     large: true,
//     'text-danger': true
// }

const largeClass = {
    large: true,
    'bg-gray': true
}
const dangerClass = {
    'text-danger': true
}
const isLarge = ref(false)
</script>

<template>
    <!-- <p>
        Hello <span v-bind:class="largeClass">Vue.js</span>
    </p>
    <p>
        Hello <span v-bind:class="[largeClass, dangerClass]">Vue.js</span>
    </p> -->

    <!-- <p>
        Hello <span v-bind:class="classObject">Vue.js</span>
    </p> -->

        <p>
        Hello <span v-bind:class="[isLarge ? largeClass : '', dangerClass]">Vue.js</span>
    </p>

</template>

<style scoped>
.large {
    font-size: 36px
}

.text-danger {
    color: red;
}

.bg-gray {
    background-color: gray;
}

.text-blue {
    color: blue;
}
</style>
