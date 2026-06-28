import React from 'react'
import { NavLink, Outlet } from 'react-router'

function College() {
  return (
    <div>
      <h2>Collge page</h2>
      <div className='college'>
        <NavLink to={'/'}>Go to Home</NavLink>
        <NavLink to={'/college'}>Student</NavLink>
        <NavLink to={'department'}>Department</NavLink>
        <NavLink to={'detail'}>Details</NavLink>
      </div>
        <Outlet />
    </div>
  )
}

export default College