import React from 'react'
import type { TaskItem } from '../types'

export default function TaskRow({ task, onToggle, onDelete }: { task: TaskItem; onToggle: (id: string) => void; onDelete: (id: string) => void }) {
    return (
        <div className={`task-row ${task.isCompleted ? 'completed' : ''}`}>
            <input type="checkbox" checked={task.isCompleted} onChange={() => onToggle(task.id)} />
            <div className="desc">{task.description}</div>
            <button className="del" onClick={() => onDelete(task.id)}>Delete</button>
        </div>
    )
}