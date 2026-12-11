import React from 'react'
import {NavLink} from "react-router-dom"

const SideBar = () => {
  return (
    <div className="sidebar">
        <h2 className="sidebar-title">Small Basket</h2>
        <nav className="sidebar-nav">
            <NavLink to="/dashboard">Dashboard</NavLink>
            <NavLink to="/Profile">All Products</NavLink>
            <NavLink to="/Cart">Cart</NavLink>
            <NavLink to="/order">Orders</NavLink>
            <NavLink to="/users">Users</NavLink>
        

            <NavLink to="/settings">Settings</NavLink>
            </nav>

               <div className="sidebar-bottom">
                <NavLink to="/logout">Logout</NavLink>
            </div>

    </div>
  )
}

export default SideBar