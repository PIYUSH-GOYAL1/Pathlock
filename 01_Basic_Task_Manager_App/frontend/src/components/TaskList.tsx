import React from 'react'
import type { TaskItem } from '../types'
import TaskRow from './TaskRow'

export default function TaskList({ tasks, onToggle, onDelete }: { tasks: TaskItem[]; onToggle: (id: string) => void; onDelete: (id: string) => void }) {
    if (!tasks.length) return <p>No tasks</p>
    return (
        <div className="task-list">
            {tasks.map(t => (
                <TaskRow key={t.id} task={t} onToggle={onToggle} onDelete={onDelete} />
            ))}
        </div>
    )
}