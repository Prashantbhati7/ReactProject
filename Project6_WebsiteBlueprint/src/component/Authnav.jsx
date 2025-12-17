import React from 'react'
import { Link } from 'react-router-dom'

function Authnav() {
    return (
        <div className='bg-slate-700 h-[5vh] items-center flex justify-center gap-10 w-full '>
           <div className="login"><Link to='/auth/login'>Login</Link></div>
           <div className="signup"><Link to='/auth/signup'>SignUp</Link> </div>
        </div>
    )
}

export default Authnav
