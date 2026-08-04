<script setup>
import { routerViewLocationKey } from 'vue-router';
import { consoleError } from 'vuetify/lib/util/console.mjs';
import TaskTable from '~/components/TaskTable.vue';

    const router = useRouter()

    const { tasks } = useTasks()
    const search = ref('')

    const data = ref(null)
    const showDialog = ref(false)

    const handleRowClick = (row) => {
        //console.log(row)
        data.value = row
        showDialog.value = true
    }

    const handleClose = () => {
        showDialog.value = false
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

            <TaskFormDialog :data="data" :showDialog="showDialog" @click:close="handleClose"></TaskFormDialog>
            
        </v-container>
    </div>
</template>