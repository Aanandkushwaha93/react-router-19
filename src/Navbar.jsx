import React from 'react'
import { NavLink, Outlet } from 'react-router'
import './assets/css/header.css'
function Navbar() {
    return (
        <div>
            <div className='headerContainer'>
                <div className="header">
                    Logo
                </div>
                <div className="link">
                    <ul>
                        <li><NavLink className={({ isActive }) => isActive ? 'custom-active' : 'yellow'} to="/">HOME</NavLink></li>
                        <li><NavLink to="/user/about">ABOUT</NavLink></li>
                        <li><NavLink to="/college">College</NavLink></li>
                        {/* <li><NavLink to="/user">User</NavLink></li> */}
                        <li><NavLink to="/user/list">User List</NavLink></li>
                        <li><NavLink to="/user/add">Add User</NavLink></li>
                        <li><NavLink to="/user/login">LOGIN</NavLink></li>
                        <li><NavLink to="/use">Use api</NavLink></li>
                        {/* <li><NavLink to="/user/list">User</NavLink></li> */}
                        {/* <li><NavLink to="/user">User</NavLink></li> */}
                    </ul>
                </div>
            </div>
            <Outlet />
        </div>
    )
}

export default Navbar