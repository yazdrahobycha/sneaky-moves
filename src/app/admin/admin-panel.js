'use client'

import {addTask} from "@/app/admin/actions";

export default function AdminPanel({ taskList }) {
    return (
        <div>
            <form>
                <label htmlFor="task">Add Task</label>
                <input id="task" name="task" type="text"/>
                <button formAction={addTask}>Add Task</button>
            </form>
            <ul>
                {taskList.map(({id, task}) => {
                    return <li key={id}>{task}</li>
                })}
            </ul>
        </div>
    )
}