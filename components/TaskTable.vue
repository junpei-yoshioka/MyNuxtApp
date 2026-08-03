<script setup>

const { tasks, headers } = useTasks()

const getStatusColor = (status) => {
    if ( status === "完了" )  return "success"
    if ( status === "進行中" ) return "primary"
    if ( status === "未着手" ) return "default"
}

const search = ref('')
const selectedTask = ref(null)
const showDialog = ref(false)
const isEditing = ref(false)



const handleRowClick = (event, { item }) => {
    selectedTask.value = item
    showDialog.value = true
}

</script>

<template>
    <v-container>

        <v-text-field
            v-model="search"
            label="検索"
            prepend-inner-icon="mdi-magnify"
            clearable
        />

        <task-form-dialog />

        <v-data-table 
            :headers="headers" 
            :items="tasks"
            :search="search"
            :items-per-page="5"
            :items-per-page-options="[5,10,15,-1]"
            hover
            @click:row="handleRowClick"
        >
            <template #item.status="{ item }">
                <v-chip :color="getStatusColor(item.status)">  
                    {{ item.status }}
                </v-chip>
            </template>
        </v-data-table>  
    </v-container>
</template>