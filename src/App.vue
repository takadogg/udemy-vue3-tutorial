<script setup lang="ts">
import { ref } from 'vue';
import Hello from './components/Hello.vue';

const message = ref("hello, Vue.js!")

const toggle = ref(true)

const colors = ref(['Red', 'Green', 'Blue'])

const user = ref({
    firstName: 'Ito',
    lastName: 'Takaaki',
    age: 23
})

const now = ref('-')

const onClick = () => {
    // console.log("onClick")
    now.value = new Date().toLocaleString()
}
</script>

<template>

<Hello />

<!-- 以下、ディレクティブのセクションまで -->
<div>
    <input type="text" v-bind:value=message>

    <p v-if=toggle>hello</p>

    <li v-for="(color, i) in colors">
    {{ i + 1 }}. {{ color }}
    </li>

    <ul>
        <li v-for="(value, key) in user">{{ key }}: {{ value }}</li>
    </ul>

    <button v-on:click="onClick">Click!</button>
    <p>{{ now }}</p>
</div>
</template>

<style scoped></style>
