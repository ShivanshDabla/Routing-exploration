import React from 'react'
import { Link } from 'react-router'

const Users = () => {

    const userdata=[
        {id:1 , name:'shivansh'},
        {id:2 , name:'rohan'},
        {id:3 , name:'nilab'},
        {id:4 , name:'ashmit'},
        {id:5 , name:'ashish'}
    ]
  return (
    <div>
        <h1>the users : </h1>

        {
            userdata.map((item,idx)=>(
                <div key={idx}>
                <h1 id='btn'><Link to={'/users/'+ item.id}>{item.name}</Link></h1>

                </div>
            ))
        }
    </div>
  )
}

export default Users