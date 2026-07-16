<script setup lang="ts">
import { ref } from 'vue';

type Todo = {
    name: string,
    isDone: boolean
}

const newItem = ref<string>('')
const todos = ref<Todo[]>([])

function addItem() {
    if(newItem.value === '') return

    let todo: Todo = {
        name: newItem.value,
        isDone: false
    }
    todos.value.push(todo)
    newItem.value = ''
}

function deleteItem(index: number) {
    // 自分の実装
    // const newTodos = todos.value.filter((todo) => todo !== todos.value[index])
    // todos.value = newTodos

    // 模範解答: splice()を使用
    todos.value.splice(index, 1)
}
</script>

<template>
    <h2>TODO List</h2>
    <form v-on:submit.prevent>
        <input type="text" v-model="newItem">
        <button v-on:click="addItem">Add</button>
    </form>

    <ul>
        <li v-for="(todo, index) in todos">
            <input type="checkbox" v-model="todo.isDone">
            <span :class="{ done: todo.isDone }">
                {{ todo.name }}
            </span>
            <button v-on:click="deleteItem(index)">Delete</button>
        </li>
    </ul>
    <pre>{{ todos }}</pre>

</template>

<style scoped>
ul {
    list-style: none;
}

li > span.done {
    text-decoration: line-through;
}
</style>
