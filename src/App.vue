<script setup lang="ts">
import { ref } from 'vue';

type Todo = {
    name: string,
    isCompleted: boolean
}

const newItem = ref<string>('')
const todos = ref<Todo[]>([])

function addItem() {
    if(newItem.value === '') return

    let todo: Todo = {
        name: newItem.value,
        isCompleted: false
    }
    todos.value.push(todo)
    newItem.value = ''
}
</script>

<template>
    <h2>TODO List</h2>
    <form v-on:submit.prevent>
        <input type="text" v-model="newItem">
        <button v-on:click="addItem">Add</button>
    </form>

    <ul>
        <li v-for="todo in todos">{{ todo.name }}</li>
    </ul>

</template>

<style scoped></style>
