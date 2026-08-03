<script setup>

const getStatusColor = (status) => {
    if ( status === "完了" )  return "success"
    if ( status === "進行中" ) return "primary"
    if ( status === "未着手" ) return "default"
}

const headers = [
    { title:"タイトル", key: "title", width: "150px" },
    { title:"ステータス", key: "status", width: "100px" },
    { title:"期限日", key: "dueDate", width: "100px" },
    { title:"担当者", key: "assignee", width: "100px" },
]

const tasks = [
    { id: 1,  title: "ログイン機能の実装",          description: "ユーザー認証機能を実装する",          status: "完了",   dueDate: "2024-06-02", assignee: "ユーザーA", createdAt: "2024-06-01" },
    { id: 2,  title: "データベース設計",            description: "テーブル定義とER図を作成する",        status: "完了",   dueDate: "2024-06-04", assignee: "ユーザーB", createdAt: "2024-06-03" },
    { id: 3,  title: "APIエンドポイントの作成",      description: "RESTful APIを設計・実装する",       status: "進行中", dueDate: "2024-06-10", assignee: "ユーザーC", createdAt: "2024-06-05" },
    { id: 4,  title: "トップページのUI実装",        description: "デザインに沿ってトップページを作成",   status: "進行中", dueDate: "2024-06-12", assignee: "ユーザーA", createdAt: "2024-06-06" },
    { id: 5,  title: "タスク一覧画面の作成",        description: "タスクを一覧表示するページを実装",     status: "未着手", dueDate: "2024-06-15", assignee: "ユーザーD", createdAt: "2024-06-07" },
    { id: 6,  title: "タスク詳細画面の作成",        description: "タスクの詳細情報を表示するページ",     status: "未着手", dueDate: "2024-06-17", assignee: "ユーザーB", createdAt: "2024-06-08" },
    { id: 7,  title: "タスク作成フォームの実装",     description: "新規タスクを作成するフォームを実装",    status: "未着手", dueDate: "2024-06-18", assignee: "ユーザーC", createdAt: "2024-06-09" },
    { id: 8,  title: "バリデーション処理の追加",     description: "入力フォームにバリデーションを設定",    status: "進行中", dueDate: "2024-06-19", assignee: "ユーザーA", createdAt: "2024-06-10" },
    { id: 9,  title: "ユニットテストの作成",        description: "各コンポーネントのテストを作成する",    status: "未着手", dueDate: "2024-06-20", assignee: "ユーザーE", createdAt: "2024-06-11" },
    { id: 10, title: "エラーハンドリングの実装",     description: "APIエラー時の処理を実装する",         status: "未着手", dueDate: "2024-06-21", assignee: "ユーザーD", createdAt: "2024-06-12" },
    { id: 11, title: "レスポンシブ対応",            description: "スマホ・タブレット表示に対応する",     status: "進行中", dueDate: "2024-06-22", assignee: "ユーザーB", createdAt: "2024-06-13" },
    { id: 12, title: "パスワードリセット機能",       description: "メールでパスワードをリセットする機能",  status: "未着手", dueDate: "2024-06-23", assignee: "ユーザーC", createdAt: "2024-06-14" },
    { id: 13, title: "通知機能の実装",              description: "タスク期限前に通知を送る機能",        status: "未着手", dueDate: "2024-06-24", assignee: "ユーザーA", createdAt: "2024-06-15" },
    { id: 14, title: "検索機能の実装",              description: "タスクをキーワードで検索できる機能",   status: "進行中", dueDate: "2024-06-25", assignee: "ユーザーE", createdAt: "2024-06-16" },
    { id: 15, title: "ソート機能の実装",            description: "タスクを日付・ステータスでソート",     status: "未着手", dueDate: "2024-06-26", assignee: "ユーザーD", createdAt: "2024-06-17" },
    { id: 16, title: "ダッシュボードの作成",         description: "タスクの進捗を可視化するページ",       status: "未着手", dueDate: "2024-06-27", assignee: "ユーザーB", createdAt: "2024-06-18" },
    { id: 17, title: "権限管理機能の実装",           description: "管理者・一般ユーザーの権限を設定",     status: "未着手", dueDate: "2024-06-28", assignee: "ユーザーC", createdAt: "2024-06-19" },
    { id: 18, title: "CSVエクスポート機能",         description: "タスク一覧をCSV形式でダウンロード",    status: "未着手", dueDate: "2024-06-29", assignee: "ユーザーA", createdAt: "2024-06-20" },
    { id: 19, title: "ダークモード対応",            description: "ダークテーマの切り替え機能を実装",     status: "未着手", dueDate: "2024-06-30", assignee: "ユーザーE", createdAt: "2024-06-21" },
    { id: 20, title: "本番環境へのデプロイ",         description: "アプリを本番サーバーにデプロイする",   status: "未着手", dueDate: "2024-07-01", assignee: "ユーザーD", createdAt: "2024-06-22" },
]

const search = ref('')
const selectedTask = ref(null)
const showDialog = ref(false)

const handleRowClick = (event, { item }) => {
    selectedTask.value = item
    showDialog.value = true
}

</script>

<template>
    <v-dialog v-model="showDialog" max-width="500">
        <v-card v-if="selectedTask">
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
                <v-spacer />
                <v-btn color="primary" @click="showDialog = false">閉じる</v-btn>
            </v-card-actions>
        </v-card>
    </v-dialog>

    <v-container>
        <v-text-field
            v-model="search"
            label="検索"
            prepend-inner-icon="mdi-magnify"
            clearable
        />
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