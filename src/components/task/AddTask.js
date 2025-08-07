import React, { useState } from 'react'

export function AddTask({ tasks, setTasks }) {

    const [taskValue, setTaskValue] = useState("");

    const handleChange = (event) => {
        setTaskValue(event.target.value);
        //console.log(event.target.value);
    }

    const handleReset = () => {
        setTaskValue("");
    }

    const handleSubmit = (event) => {

        event.preventDefault();
        //console.log(taskValue);

        const task = { id: Math.floor(Math.random() * 10000), name: taskValue, email: " hey", status: "Incompleted" }
        console.log(task);
        setTasks([...tasks, task])
        handleReset();

    }


    return (
        <section className="addTask">
            {taskValue}
            <form onSubmit={handleSubmit}>
                <label htmlFor='addTask'>Add Task</label>
                <input onChange={handleChange} type='text' name='addTask' id='addTask' value={taskValue} />
                <button type='submit'> Submit </button>
                <span onClick={handleReset} className="reset">Reset</span>
            </form>
        </section>
    )
}
