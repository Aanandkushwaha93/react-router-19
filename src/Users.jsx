import React from 'react'
import { Link } from 'react-router'

function Users() {
    const data = [
        { id: 1, name: 'success' },
        { id: 2, name: 'power' },
        { id: 3, name: 'strength' },
        { id: 4, name: 'disipline' },
    ]
    return (
        <div style={{ marginLeft: '12px' }}>
            <h2>User list</h2>
            {
                data.map((item) => (
                    <>
                        {/* <Link style={{ margin: '12px', display: 'block' }} to={'/user/' + item.id}>{item.name}</Link><br /> */}
                        {/* below code used in optional segment */}
                        <Link style={{ margin: '12px', display: 'block' }} to={'/user/' + item.id + '/' + item.name}>{item.name}</Link><br />
                    </>
                ))
            }
        </div >
    )
}

export default Users