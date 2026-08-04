<script setup lang="ts">
    const showDialog = ref(false)

    // const selectedTask = ref(null)
    // const showDialog = ref(false)

    // const handleRowClick = (event, { item }) => {
    //     selectedTask.value = item
    //     showDialog.value = true
    // }
</script>

<template>
    <v-btn color="primary" @click="showDialog = true">
        新規作成
    </v-btn>
        <v-dialog>
        <v-card v-if="showDialog">
            <v-card-title>
                タスク新規作成
            </v-card-title>
        </v-card>
    </v-dialog>

    <!-- <v-dialog v-model="selectedTask.value" max-width="500">
        <v-card v-if="showDialog">
            <v-card-title>
                {{ selectedTask.title }}
            </v-card-title>
            
            <v-card-text>
                <v-list>
                    <v-list-item title="詳細"   :subtitle="selectedTask.description" />
                    <v-list-item title="ステータス">
                        <template #subtitle>
                            <v-chip :color="getStatusColor(selectedTask.status)">  
                                {{ selectedTask.status }}
                            </v-chip>
                        </template>
                    </v-list-item>
                    <v-list-item title="期限日" :subtitle="selectedTask.dueDate" />
                    <v-list-item title="担当者" :subtitle="selectedTask.assignee" />
                    <v-list-item title="作成日" :subtitle="selectedTask.createdAt" />
                </v-list>
            </v-card-text>

            <v-card-actions>
                <v-btn color="primary" variant="elevated" @click="isEditing = true">編集</v-btn>
            </v-card-actions>
            
            <v-card-actions>
                <v-spacer />
                <v-btn color="primary" variant="elevated" @click="showDialog = false">閉じる</v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog> -->

</template>