<script setup lang="ts">
    import type { Task, TaskStatus } from '~/types/task'

    const headers = [
        { title:"タイトル", key: "title", width: "150px" },
        { title:"ステータス", key: "status", width: "100px" },
        { title:"期限日", key: "dueDate", width: "100px" },
        { title:"担当者", key: "assignee", width: "100px" },
    ]

    const props = defineProps<{
        tasks: Task[]
        search: string
    }>()

    const emit = defineEmits<{
        'click:item': [item: Task]
    }>()

    const handleRowClick = ( 
        _event: Event,
        row: { item: Task } 
    ): void => {
        emit('click:item', row.item)
    }

    const getStatusColor = ( status: TaskStatus) => {
        if ( status === "完了" )  return "success"
        if ( status === "進行中" ) return "primary"
        if ( status === "未着手" ) return "default"
    }
</script>

<template>
    <v-data-table 
        :headers="headers" 
        :items="props.tasks"
        :search="props.search"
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
</template>