import React from 'react'
import Page_not_Found from './assets/Images/Page_not_Found.jpg'
import { Link } from 'react-router'
function PageNotFound() {
  return (
    <div className='pagenfound'>
        <h1>Page Not Found</h1>
        <Link to={'/'}>Go to Home Page</Link>
        <img src={Page_not_Found} alt="404 image" />
    </div>
  )
}

export default PageNotFound