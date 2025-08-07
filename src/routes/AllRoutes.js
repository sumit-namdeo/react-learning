import React from 'react'
import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Home, Contact } from '../pages';
import { TaskList, AddTask, ProductDetail, Counter, ProductList } from '../components';

export function AllRoutes() {

    const [tasks, setTasks] = useState([{ id: 12, name: "John Doe", email: "john.doe@gmail.com", status: "completed" }, { id: 13, name: "John cena", email: "john.cena@gmail.com", status: "completed" }, { id: 14, name: "Henry cena", email: "henery.cena@gmail.com", status: "Incompleted" }])

    return (
        <>
            <Routes>
                <Route path='/' element={<Home />}></Route>
                <Route path='products' element={<ProductList />}></Route>

                <Route path='tasklist' element={<TaskList tasks={tasks} setTasks={setTasks} title="Task List - All Items" subtitle="This is a list that display a task list" />}>
                    <Route path='addtask' element={<AddTask tasks={tasks} setTasks={setTasks} />} />
                </Route>
                <Route path='counter' element={<Counter />}></Route>
                <Route path='product/:1' element={<ProductDetail />}></Route>
                <Route path='contact' element={<Contact />}></Route>
            </Routes>
        </>
    )
}
