import type { TaskItem } from './types';


const API_BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:5000';


export async function fetchTasks(): Promise<TaskItem[]> {
    const res = await fetch(`${API_BASE}/api/tasks`);
    if (!res.ok) throw new Error('Failed to fetch tasks');
    return await res.json();
}

export async function createTask(desc: string): Promise<TaskItem> {
    const res = await fetch(`${API_BASE}/api/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description: desc, isCompleted: false }),
    });
    if (!res.ok) throw new Error('Failed to create');
    return await res.json();
}

export async function updateTask(task: TaskItem): Promise<void> {
    const res = await fetch(`${API_BASE}/api/tasks/${task.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: task.id, description: task.description, isCompleted: task.isCompleted }),
    });
    if (!res.ok) throw new Error('Failed to update');
}

export async function deleteTask(id: string): Promise<void> {
    const res = await fetch(`${API_BASE}/api/tasks/${id}`, { method: 'DELETE' });
    if (!res.ok) throw new Error('Failed to delete');
}