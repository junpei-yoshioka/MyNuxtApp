export type TaskStatus = '未着手' | '進行中' | '完了'

export interface Task {
    id: number,
    title: string,
    description?: string,
    status: TaskStatus,
    dueDate: string,
    assignee: string,
    createdAt: string,
}