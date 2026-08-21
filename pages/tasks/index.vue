<script setup lang="ts">

    import type { Task } from '~/types/task'

    const { tasks } =  getTasks()
    const search = ref('')

    //データの初期化
    const data = ref<Task>({
        id: undefined, 
        title: undefined, 
        description: undefined, 
        status: "未着手", 
        dueDate: undefined, 
        assignee: undefined, 
        createdAt: undefined 
    })

    const showDialog = ref(false)

    const isCreating = ref(false)

    //タスク一覧の行が押されたときに、データを取得
    const handleRowClick = (row: Task) => {
        data.value = row
        showDialog.value = true
    }

    //キャンセル・閉じるボタンが押されたとき
    const handleClose = () => {
        //data.value = {}
        isCreating.value = false
        showDialog.value = false
    }

    //保存ボタンを押したとき
    const handleSave = (editData: Omit<Task, "createdAt">) => {

        const newTask: Task = {
            ...editData,
            createdAt: undefined
        }

        //新規作成の場合に、editData.idに「配列の要素数＋１」の番号を付与
        if (isCreating.value) {
            newTask.id = tasks.value.length + 1
            tasks.value.push(newTask)
        } 
        //編集の場合は、該当するidのデータを上書き
        else { 
            for(let i = 0; i < tasks.value.length; i++){
                if( tasks.value[i].id === newTask.id ){
                tasks.value[i] = newTask
                }
            }
        }
        
        isCreating.value = false
    }

    //新規作成ボタンを押したとき
    const handleCreateTask = () => {
        isCreating.value = true
        showDialog.value = true
    }
</script>

<template>
    
    <div class="tasks-page" >
        <v-container>
            <div class="d-flex flex-row justify-center">
                <v-text-field
                    v-model="search"
                    label="検索"
                    prepend-inner-icon="mdi-magnify"
                    clearable
                />

                <v-btn color="primary" @click="handleCreateTask">新規作成</v-btn>
            </div>

            <TaskTable :tasks="tasks" :search="search" @click:item="handleRowClick"></TaskTable>

            <TaskFormDialog :data="data" v-model:show-dialog="showDialog" :is-creating="isCreating" @click:close="handleClose" @click:save="handleSave"></TaskFormDialog>
            
        </v-container>
    </div>
</template>