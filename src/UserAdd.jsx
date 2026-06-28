import React, { useState } from 'react'

function UserAdd() {
    const [Name, setName] = useState('')
    const [Email, setEmail] = useState('')
    const [Age, setAge] = useState('')

    const addUser = async () => {
        const data = await fetch('http://localhost:3000/users',
            {
                method: 'POST',
                body: JSON.stringify({ name: Name, email: Email, age: Age })
            }
        )
    }
    return (
        <div>
            <h2>Add New User</h2>
            <input className='border-1' placeholder='Enter Name' type="text"  onChange={(e) => setName(e.target.value)} /> <br /><br />
            <input className='border-1' placeholder='Enter Email' type="text"  onChange={(e) => setEmail(e.target.value)} /> <br /><br />
            <input className='border-1' placeholder='Enter Age' type="number"  onChange={(e) => setAge(e.target.value)} /> <br /><br />
            <button onClick={addUser} className="bg-purple-500 text-white px-6 py-2 rounded-full"> + Add</button>
        </div>
    )
}

export default UserAdd