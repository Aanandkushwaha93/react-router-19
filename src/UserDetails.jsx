import React from 'react'
import { Link, useParams } from 'react-router'

function UserDetails() {
    const paramData = useParams();
    return (
        <div style={{ marginInline: 'auto' }}>
            <h2>User Details page</h2>
            <Link to={'/user'}>Go to Home </Link>
            <h2>User id is :{paramData.id}</h2>
        </div>
    )
}

export default UserDetails  