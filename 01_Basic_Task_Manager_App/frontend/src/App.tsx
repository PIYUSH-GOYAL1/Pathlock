import React, { useEffect, useState } from 'react'
import type { TaskItem } from './types'
import * as api from './api'
import TaskForm from './components/TaskForm'
import TaskList from './components/TaskList'


type Filter = 'all' | 'active' | 'completed'


const LOCAL_KEY = 'todo_local_tasks'

export default function App() {


async function handleAdd(description: string) {
try {
const created = await api.createTask(description)
setTasks(prev => [created, ...prev])
} catch (e) {
// If server fails, create local fallback
const local: TaskItem = { id: crypto.randomUUID(), description, isCompleted: false }
setTasks(prev => [local, ...prev])
}
}


async function handleToggle(id: string) {
const t = tasks.find(x => x.id === id)
if (!t) return
const updated = { ...t, isCompleted: !t.isCompleted }
setTasks(prev => prev.map(p => (p.id === id ? updated : p)))
try {
await api.updateTask(updated)
} catch {
// ignore — local state already updated
}
}


async function handleDelete(id: string) {
setTasks(prev => prev.filter(t => t.id !== id))
try {
await api.deleteTask(id)
} catch {
// ignore
}
}


const visible = tasks.filter(t =>
filter === 'all' ? true : filter === 'active' ? !t.isCompleted : t.isCompleted
)


return (
<div className="container">
<h1>Todo App (.NET 8 + React + TS)</h1>
<TaskForm onAdd={handleAdd} />


<div className="filters">
<button onClick={() => setFilter('all')} className={filter === 'all' ? 'active' : ''}>All</button>
<button onClick={() => setFilter('active')} className={filter === 'active' ? 'active' : ''}>Active</button>
<button onClick={() => setFilter('completed')} className={filter === 'completed' ? 'active' : ''}>Completed</button>
</div>


{loading ? <p>Loading...</p> : <TaskList tasks={visible} onToggle={handleToggle} onDelete={handleDelete} />}


{error && <p className="error">{error}</p>}
</div>
)
}