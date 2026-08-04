<script setup>
    const showDialog = ref(false)
    const isEditing = ref(false)
    const props = defineProps([ 'data','showDialog' ])

    const emit = defineEmits([ 'click:close' ])

    const handleClose = () => {
        emit('click:close')
    }
    const getStatusColor = (status) => {
        if ( status === "完了" )  return "success"
        if ( status === "進行中" ) return "primary"
        if ( status === "未着手" ) return "default"
    }
</script>

<template>
    <v-dialog v-model="props.showDialog" max-width="500">
        <v-card v-if="props.data">
            <v-card-title>
                {{ props.data.title }}
            </v-card-title>
            
            <v-card-text>
                <v-list>
                    <v-list-item title="詳細"   :subtitle="props.data.description" />
                    <v-list-item title="ステータス">
                        <template #subtitle>
                            <v-chip :color="getStatusColor(props.data.status)">  
                                {{ props.data.status }}
                            </v-chip>
                        </template>
                    </v-list-item>
                    <v-list-item title="期限日" :subtitle="props.data.dueDate" />
                    <v-list-item title="担当者" :subtitle="props.data.assignee" />
                    <v-list-item title="作成日" :subtitle="props.data.createdAt" />
                </v-list>
            </v-card-text>

            <v-card-actions>
                <v-btn color="primary" variant="elevated">編集</v-btn>
            </v-card-actions>
            
            <v-card-actions>
                <v-spacer />
                <v-btn color="primary" variant="elevated" @click="handleClose">閉じる</v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>

</template>