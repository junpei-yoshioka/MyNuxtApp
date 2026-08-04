<script setup>
import { routerViewLocationKey } from 'vue-router';
import TaskTable from '~/components/TaskTable.vue';

    const router = useRouter()

    const { tasks } = useTasks()
    const search = ref('')

    const handleRowClick = (row) => {
        console.log(row)
    }
</script>

<template>
    
    <div class="tasks-page" >
        <v-container>
            <v-text-field
                v-model="search"
                label="検索"
                prepend-inner-icon="mdi-magnify"
                clearable
            />

            <TaskTable :tasks="tasks" :search="search" @click:item="handleRowClick"></TaskTable>
            
        </v-container>
    </div>
</template>