
<template>
    <v-container>
        <v-card class="mx-auto" max-width="400" elevation="4">

        <v-card-text>
        
            <v-alert
                v-if="errorMessage"
                type="error"
                dismissible
                close-button-props="{ icon: 'mdi-close' }"
                @update:model-value="errorMessage = ''"
                class="mb-6"
            >
                {{ errorMessage }}
            </v-alert>

            <v-alert
                v-if="successMessage"
                type="success"
                class="mb-6"
            >
                {{ successMessage }}
            </v-alert>

        <v-form ref="form" @submit.prevent="handleLogin" class="login-form">
            <v-text-field
                v-model="email"
                label="メールアドレス"
                type="email"
                prepend-inner-icon="mdi-email"
                :rules="emailRules"
                required
                outlined
                class="mb-4"
            />
            <v-text-field
                v-model="password"
                label="パスワード"
                type="password"
                prepend-inner-icon="mdi-lock"
                :rules="passwordRules"
                required
                outlined
                class="mb-4"
            />
            <v-btn
                type="submit"
                color="primary"
                size="large"
                block
                :loading="isLoading"
            >
                ログイン
            </v-btn>
        </v-form>
        </v-card-text>
        </v-card>
    </v-container>
</template>

<script setup lang="ts">
import {ref} from 'vue';

const form = ref();
const email = ref('');
const password = ref('');
const isLoading = ref(false);
const errorMessage = ref('');
const successMessage = ref('');

// バリデーションルール
const emailRules = [
    (v: string) => !!v || 'メールアドレスは必須です',
    (v: string) => /.+@.+\..+/.test(v) || '有効なメールアドレスを入力してください'
];

const passwordRules = [
    (v: string) => !!v || 'パスワードは必須です',
    (v: string) => v.length >= 8 || 'パスワードは8文字以上である必要があります'
];

const emit = defineEmits<{
    submit: [payload: { email: string, password: string }]
}>()

const handleLogin = async () => {
    const { valid } = await form.value.validate()

    if (!valid) {
        errorMessage.value = '入力内容を確認してください'
        return
    }

    isLoading.value = true
    errorMessage.value = ''

    try {
        emit('submit', {
            email: email.value,
            password: password.value
        })

        successMessage.value = 'ログイン成功'

    } catch (error: any) {
        errorMessage.value = error.message || 'ログインに失敗しました'
    } finally {
        isLoading.value = false
    }
}
</script>

<style scoped>
.login-form {
  background-color: #f5f5f5;
  padding: 2rem;
  border-radius: 8px;
}
</style>