import React, { useEffect, useState } from 'react'

function Details() {
  const [data, setdata] = useState([])
  const [loading, setloading] = useState(false)
  useEffect(() => {
    setloading(true)
    getData()
  }, [])
  async function getData() {
    let data = await fetch('http://localhost:3000/users');
    data = await data.json();
    setdata(data)
    setloading(false)
  }
  console.log(data);
  console.log(Array.isArray(data));
  console.log(data.length);
  return (
    <div>
      <h2>Details</h2>
      {
       !loading ? data && data.map((item, index) => (
          <h2 key={index}>
            <ul>
              <li>Name : {item['name']}</li>
              <li>Age : {item['age']}</li>
            </ul>
          </h2>
        )):<h2>Data loading....</h2>
      }
    </div>
  )
}

export default Details