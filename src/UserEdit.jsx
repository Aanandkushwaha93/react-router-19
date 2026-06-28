import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'

function UserEdit() {
  const [Name, setName] = useState('')
  const [Email, setEmail] = useState('')
  const [Age, setAge] = useState('')
  const { id } = useParams()
  const navigate = useNavigate();
  const url = 'http://localhost:3000/users/' + id;
  useEffect(() => {
    getdata()
  }, [])
  const getdata = async () => {
    let data = await fetch(url, { method: 'get' })
    data = await data.json();
    console.log(data)
    setName(data.name);
    setEmail(data.email)
    setAge(data.age)
  }
  const updateUser = async() => {
    let data = await fetch(url, {
      method: 'put',
      body: JSON.stringify({ name: Name, email: Email, age: Age })
    })
    data = await data.json()
    console.log(data) 
    navigate('/user/list')
  }
  return (
    <div>
      <h2>Add New User</h2>
      <input value={Name} className='border-1' placeholder='Enter Name' type="text" onChange={(e) => setName(e.target.value)} /> <br /><br />
      <input value={Email} className='border-1' placeholder='Enter Email' type="text" onChange={(e) => setEmail(e.target.value)} /> <br /><br />
      <input value={Age} className='border-1' placeholder='Enter Age' type="number" onChange={(e) => setAge(e.target.value)} /> <br /><br />
      <button onClick={updateUser} className="bg-green-500 text-white px-4 py-2 rounded-md">Update user</button>
    </div>
  )
}

export default UserEdit