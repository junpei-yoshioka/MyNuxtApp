<script setup>
    const isEditing = ref(false)
    //空データで初期化
    const editData = ref({id:undefined, title:undefined, description:undefined, status:undefined, dueDate:undefined, assignee: undefined, createdAt: undefined})

    const props = defineProps([ 'data', 'showDialog', 'isCreating' ])

    const emit = defineEmits([ 'click:close','click:save' ])

    const handleEdit = () => {
        isEditing.value = true
        editData.value = { ...props.data }
    }

    const handleClose = () => {
        isEditing.value = false
        editData.value = {} //編集→キャンセル→新規作成の際にデータが残っていることを防ぐ）
        emit('click:close')
    }

    const handleSave = () => {
        isEditing.value = false
        emit('click:save', editData.value )
        emit('click:close')
        editData.value = {} //編集（データ書き換え）後に、editDataの初期化 （編集→新規作成の際にデータが残っていることを防ぐ）
    }

    const getStatusColor = (status) => {
        if ( status === "完了" )  return "success"
        if ( status === "進行中" ) return "primary"
        if ( status === "未着手" ) return "default"
    }
</script>

<template>
    <v-dialog v-model="props.showDialog" max-width="500">
        <v-card>
            <v-card-title>
                <span v-if="isCreating && !isEditing">タスク新規作成</span>
                <span v-else-if="!isCreating && isEditing">タスク編集</span>
                <span v-else>タスク詳細</span>
            </v-card-title>

            <v-card-text>
                <v-list>
                    <v-list-item title="タイトル">
                        <v-text-field v-if="isEditing || isCreating " v-model="editData.title" />
                        <span v-else>{{ props.data.title }}</span>
                    </v-list-item>
            
                    <v-list-item title="詳細">
                        <v-text-field v-if="isEditing || isCreating " v-model="editData.description" />
                        <span v-else>{{ props.data.description }}</span>
                    </v-list-item>
            
                    <v-list-item title="ステータス">
                        <v-text-field v-if="isEditing || isCreating " v-model="editData.status" />
                        <v-chip v-else :color="getStatusColor(props.data.status)">  
                            {{ props.data.status }}
                        </v-chip>
                    </v-list-item>

                    <v-list-item title="期限日">
                        <v-text-field v-if="isEditing || isCreating " v-model="editData.dueDate" type="date" />
                        <span v-else>{{ props.data.dueDate }}</span>
                    </v-list-item>
                        
                    <v-list-item title="担当者">
                        <v-text-field v-if="isEditing || isCreating " v-model="editData.assignee" />
                        <span v-else>{{ props.data.assignee }}</span>
                    </v-list-item>
                </v-list>
            </v-card-text>

            <v-card-actions v-if="isCreating || isEditing">
                <v-btn color="primary" variant="elevated" @click="handleSave">保存</v-btn>
                <v-btn color="primary" variant="elevated" @click="handleClose">キャンセル</v-btn>
            </v-card-actions>

            <v-card-actions v-else>
                <v-btn color="primary" variant="elevated" @click="handleEdit">編集</v-btn>
                <v-btn color="primary" variant="elevated" @click="handleClose">閉じる</v-btn>
            </v-card-actions>
            
            
        </v-card>
    </v-dialog>
</template>