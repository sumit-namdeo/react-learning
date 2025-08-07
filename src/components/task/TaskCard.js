import React from 'react'

export default function TaskCard(props) {
    return (
        <>
            <li key={props.task.id}>
                <span>{props.task.id}</span> - <span> {props.task.name}</span>
                <button onClick={() => props.handleDelete(props.task.id)} className="tdelete">Delete</button>
            </li>
        </>
    )
}
