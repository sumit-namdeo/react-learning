import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';

import TaskCard from './TaskCard';
import AlertCard from '../AlertCard';

export function TaskList({ title, subtitle, tasks, setTasks }) {


    const [show, setShow] = useState(true)


    function handleDelete(id) {
        setTasks(tasks.filter(task => id !== task.id));
    }

    function handleReset() {
        setTasks([{ id: 12, name: "John Doe", email: "john.doe@gmail.com", status: "completed" }, { id: 13, name: "John cena", email: "john.cena@gmail.com", status: "completed" }, { id: 14, name: "Henry cena", email: "henery.cena@gmail.com", status: "Incompleted" }])
    }

    return (
        <>
            <h2> {title} </h2>
            <h3> {subtitle} </h3>
            <Outlet />
            <div className="tasks">
                <div className="showlistContainer">
                    <button onClick={() => setShow(!show)} className="showList">
                        Toggle List
                    </button>

                    <button onClick={handleReset} className="resetTask">
                        Reset
                    </button>
                </div>
                <ul>
                    {show &&

                        tasks.map((task, index) => (

                            <TaskCard task={task} handleDelete={handleDelete} />
                        ))

                    }
                </ul>

                <AlertCard result="partial-success">
                    <p>Alert Card P tag</p>
                    <p className="title">Sucess Lorem ipsum dolor sit amet.</p>
                    <p className="description">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Facilis, ducimus?</p>

                </AlertCard>

                <AlertCard result="box success">
                    <p className="title">Success Lorem ipsum dolor sit amet.</p>
                    <p className="description">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Facilis, ducimus?</p>
                </AlertCard>

                <AlertCard result="box error">
                    <p className="title">Error Lorem ipsum dolor sit amet.</p>
                    <p className="description">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Facilis, ducimus?</p>
                </AlertCard>

                <AlertCard result="box warning">
                    <p className="title"> Warning Lorem ipsum dolor sit amet.</p>
                    <p className="description">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Facilis, ducimus?</p>
                </AlertCard>
            </div>
        </>
    )
}
