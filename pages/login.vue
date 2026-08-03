<template>
    <div class="login-page">
        <LoginForm @submit="handleLoginSubmit" />
    </div>
</template>

<script setup lang="ts">
const router = useRouter()

const handleLoginSubmit = async (payload: { email: string; password: string }) => {
    try {
        console.log('ログイン成功:', payload)

        await navigateTo('/tasks')
    } catch (error: any) {
        console.error('エラー:', error)
    }
}
</script>