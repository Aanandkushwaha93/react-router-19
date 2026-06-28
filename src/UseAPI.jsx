import React, { Suspense, use } from 'react'

const fetchData =()=> fetch('https://dummyjson.com/users').then((responce) => responce.json())
const userResource = fetchData();
function UseAPI() {
  return (
    <div>
      <h2>Use of use api </h2>
      <Suspense fallback={<h2>Loading...</h2>}>
        <User userResource={userResource} />
      </Suspense>
    </div>
  )
}

export default UseAPI

function User({ userResource }) {
  const data = use(userResource);
  console.log(data.users);
  
  return (
    <div>
      {
        data?.users?.map((item) => (
          <h2>{item?.firstName}</h2>
        ))
      }
    </div>
  )
}