import React from 'react'
import {Link, Route, Routes } from 'react-router'
import Home from './Home'
import About from './About'
import Contact from './Contact'
import Men from './Men'
import Women from './Women'
import Users from './Users'
import Userdetail from './Userdetail'


const App = () => {
  return (
    <div>
    <div id='nav'>
      <Link to='/'>Home</Link>
      <Link to='/about'>about</Link>
      <Link to='/contact'>contact</Link>
      <Link to='/users'>users</Link>
    </div>
        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/about' element={<About />} />
            <Route path='/users' element={<Users />}></Route>
            <Route path='/users/:id' element={<Userdetail />}></Route>
            <Route path='/contact' element={<Contact/>}>
              <Route path='men' element={<Men />}/>
              <Route path='women' element={<Women />}/>
            </Route>
            <Route path='/*' element={<h1>page not found</h1>}/>
        </Routes>
    </div>
  )
}

export default App