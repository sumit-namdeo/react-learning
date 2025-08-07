import React from 'react'
import Logo from '../logo.svg'
import { Link, NavLink } from 'react-router-dom'

export const Header = () => {
    return (
        <header>
            <Link href='' className='logo'>
                <img src={Logo} width="50px" />
            </Link>
            <nav className='navigation'>
                <NavLink to='/'>Home</NavLink>
                <NavLink to='/products'>Products</NavLink>
                <NavLink to='/product/1'>Product details</NavLink>
                <NavLink to='/tasklist'>Task List</NavLink>
                <NavLink to='/tasklist/addtask'>Add Task</NavLink>
                <NavLink to='/counter'>Counter</NavLink>
                <NavLink to='/contact'>Contact</NavLink>
            </nav>
        </header>
    )
}
