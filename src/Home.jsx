import React, { lazy, Suspense, useState } from 'react'
// import UseReducer from './UseReducer'
const UserReducer = lazy(() => import('./UseReducer'))
function Home() {
  const [load, setload] = useState(false)
  return (
    <div>
      <h2>Home</h2>
      <button type='button' className='bg-gray-500 text-white px-6 py-2 rounded-full' onClick={()=>setload(true)}>  Load page</button>
      {/* {
        load ? <UserReducer /> : null
      } */}
      {
        load ?<Suspense fallback={<h2>loading...</h2>}> <UserReducer /></Suspense> : null
      }
    </div>
  )
}

export default Home