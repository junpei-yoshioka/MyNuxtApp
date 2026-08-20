export type TaskStatus = '未着手' | '進行中' | '完了'

export interface Task {
    id: number | undefined,
    title: string | undefined,
    description?: string,
    status: TaskStatus | '',
    dueDate: string | undefined,
    assignee: string | undefined,
    createdAt: string | undefined,
}