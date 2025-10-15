import React from 'react'
import { Link, useParams } from 'react-router'

const Userdetail = () => {

    const paramdetail = useParams();
    console.log(paramdetail)
    return (
        <div>Userdetail is : {paramdetail.id}
            <br></br>
            <h1 id='btn'><Link to='/users'>back</Link></h1>
        </div>

    )
}

export default Userdetail