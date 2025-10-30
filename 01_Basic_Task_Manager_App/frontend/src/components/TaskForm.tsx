import React, { useState } from 'react'

export default function TaskForm({ onAdd }: { onAdd: (desc: string) => void }) {
    const [text, setText] = useState('')

    function submit(e: React.FormEvent) {
        e.preventDefault()
        if (!text.trim()) return
        onAdd(text.trim())
        setText('')
    }

    return (
        <form onSubmit={submit} className="task-form">
            <input value={text} onChange={e => setText(e.target.value)} placeholder="Add a task" />
            <button type="submit">Add</button>
        </form>
    )
}