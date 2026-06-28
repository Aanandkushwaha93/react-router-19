import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router';

function UserList() {
  const navigate = useNavigate();
  const url = 'http://localhost:3000/users';
  const [data, setdata] = useState([])
  const [loading, setloading] = useState(false)
  useEffect(() => {
    setloading(true)
    getData()
  }, [])
  async function getData() {
    let data = await fetch(url);
    data = await data.json();
    setdata(data)
    setloading(false)
  }
  const handleDelete = async (id) => {
    let responce = await fetch(url + "/" + id, {
      method: 'delete'
    })
    responce = await responce.json();
    if (responce) {
      console.log(responce)
      getData()
    }

  }
  const edithandle = (id) => {
    // let responce = await fetch(url + "/" + id, {
    //   method: 'update',
    //   id: id
    // })
    navigate('/user/edit/'+id)
    console.log(id)
  }
  return (
    <div>
      <h2>UserList</h2>
      {
        !loading ? data && data.map((item, index) => (
          <h2 key={index} className='m-3 p-3'>
            <ul className='border-1 p-5 radius-23 rounded-sm m-2'>
              <li className='text-blue-500 '>Name : {item['name']}</li>
              <li className='font-bold'>Email : {item['email']}</li>
              <li>Age : {item['age']}</li>
              <li><button className=" mr-3 bg-red-600 hover:bg-red-700 text-white font-semibold p-2 rounded-lg shadow-md transition duration-300"
                type='button' onClick={() => handleDelete(item.id)}>DELETE</button>
                <button className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold p-2 rounded-lg shadow-md transition duration-300"
                  type='button' onClick={() => edithandle(item.id)}>EDIT</button>
              </li>
            </ul>
          </h2>
        )) : <h2>Data loading....</h2>
      }
    </div>
  )
}

export default UserList