<script setup lang="ts">

    import type { Task } from '~/types/task'

    const isEditing = ref(false)
    const formRef = useTemplateRef('form')

    //v-form,v-selectの
    const status = ['完了', '進行中', '未着手']

    //データの初期化
    const editData = ref<Task>({ 
        id: undefined, 
        title: undefined, 
        description: undefined, 
        status: '', 
        dueDate: undefined, 
        assignee: undefined, 
        createdAt: undefined 
    })

    const props = defineProps<{
        data: Task
        showDialog: boolean
        isCreating: boolean
    }>()

    const emit = defineEmits<{
        'click:close': []
        'click:save': [editData: Task]
    }>()

    //入力、読み取りモードの変更のフラグ
    const isFormMode = computed(() => props.isCreating || isEditing.value )

    // バリデーションルール
    const formRules = ([
        (v: string) => !!v || '必須項目です'
    ])

    const handleEdit = () => {
        isEditing.value = true
        editData.value = { ...props.data }
    }

    const handleClose = () => {
        
        //編集→キャンセル→新規作成の際にデータが残っていることを防ぐ）
        editData.value = { 
            id: undefined, 
            title: undefined, 
            description: undefined, 
            status: '', 
            dueDate: undefined, 
            assignee: undefined, 
            createdAt: undefined 
        }
        emit('click:close')
        isEditing.value = false
    }

    //保存（バリデーションチェック）
    const validateAndSave = async () => {
        const result = await formRef.value?.validate() //form:rulesの結果をresultに代入　バリデーションの結果が出るまで待機
        //value?. オプショナルチェーン演算子　値がnullの場合に、undefinedを返す

        if (!result?.valid) return //result.validの値が偽（nullやundefined）の場合、ここで関数の処理を終了

        emit('click:save', editData.value)
        emit('click:close')
        isEditing.value = false

        //編集→キャンセル→新規作成の際にデータが残っていることを防ぐ）
        editData.value = { 
            id: undefined, 
            title: undefined, 
            description: undefined, 
            status: '', 
            dueDate: undefined, 
            assignee: undefined, 
            createdAt: undefined 
        }
    }

    //ステータス
    const getStatusColor = (status: string) => {
        if ( status === "完了" )  return "success"
        if ( status === "進行中" ) return "primary"
        if ( status === "未着手" ) return "default"
    }
</script>

<template>
    <v-dialog v-model="props.showDialog" max-width="500">
        <v-card>
            <v-card-title>
                <span v-if="props.isCreating && !isEditing">タスク新規作成</span>
                <span v-else-if="!props.isCreating && isEditing">タスク編集</span>
                <span v-else>タスク詳細</span>
            </v-card-title>

            <v-card-text>
                <v-form v-if="isFormMode" ref="form">
                    <v-text-field v-model="editData.title" label="タイトル" type="text" :rules="formRules" />
                    <v-text-field v-model="editData.description" label="詳細" type="text" />
                    <v-select v-model="editData.status" label="ステータス" :items="status" :rules="formRules" />
                    <v-text-field v-model="editData.dueDate" label="期限日" type="date" :rules="formRules" />
                    <v-text-field v-model="editData.assignee" label="担当者" type="text" :rules="formRules" />
                </v-form>

                <div v-else>
                    <div><h3>タイトル</h3><p>{{ props.data.title }}</p></div>
                    <div><h3>詳細</h3><p>{{ props.data.description }}</p></div>
                    <div><h3>ステータス</h3><p><v-chip :color="getStatusColor(props.data.status)">{{ props.data.status }}</v-chip></p></div>
                    <div><h3>期限日</h3><p>{{ props.data.dueDate }}</p></div>
                    <div><h3>担当者</h3><p>{{ props.data.assignee }}</p></div>
                </div>
            </v-card-text>

            <v-card-actions v-if="isFormMode">
                <v-btn color="primary" variant="elevated" @click="validateAndSave">保存</v-btn>
                <v-btn color="primary" variant="elevated" @click="handleClose">キャンセル</v-btn>
            </v-card-actions>

            <v-card-actions v-else>
                <v-btn color="primary" variant="elevated" @click="handleEdit">編集</v-btn>
                <v-btn color="primary" variant="elevated" @click="handleClose">閉じる</v-btn>
            </v-card-actions>
            
        </v-card>
    </v-dialog>
</template>