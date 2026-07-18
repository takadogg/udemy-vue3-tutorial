<script setup lang="ts">
import axios from 'axios';
import { debounce } from 'lodash-es';
import { onMounted, ref, watch } from 'vue';

const items = ref(null)
const keyword = ref('')
const message = ref('')
const debouncedGetAnswer = debounce(getAnswer, 1000)

function getAnswer() {
    if(keyword.value === '') {
        console.log('karamoji')
        items.value = null
        return
    }

    message.value = 'Loding...'

    const params = { page: 1, per_page: 20, query: keyword.value }
    axios.get('https://qiita.com/api/v2/items', { params })
        .then(function(response){
            // console.log('response')
            items.value = response.data
        })
        .catch(function(error){
            message.value = 'Error!' + error
        })
        .finally(function() {
            message.value = ''
        })
    
}


watch(
    () => keyword.value,
    (newKeyword) => {
        console.log(newKeyword)
        message.value = 'Waiting for you to stop typing...'
        debouncedGetAnswer()
    }
)
</script>

<template>
    <p>
        <input type="text" v-model="keyword">
    </p>
    <p>{{ message }}</p>
    <ul>
        <li v-for="item in items">
            <a v-bind:href="item.url" target="_blank">
                {{ item.title }}
            </a> 
            likes: {{ item.likes_count }}
        </li>
    </ul>
</template>

<style scoped>

</style>
