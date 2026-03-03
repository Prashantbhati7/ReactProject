import React from 'react'
import { useUserContext } from '../context/userContext'
const OtherPage = () => {
    const {user}= useUserContext();
  return (
    <div>
       {user?<div> welcome ! {user.username} </div> : <div> No User Logged in !! </div>}
    </div>
  )
}

export default OtherPage
