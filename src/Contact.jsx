import React from 'react'
import { Outlet,Link } from 'react-router'

const Home = () => {
  return (
    <div>
       <div id='option'>
        <Link to='/contact/men' >Men</Link>
        
        <Link to='/contact/women' >Women</Link>
       </div>
       <Outlet />
    </div>
  )
}

export default Home