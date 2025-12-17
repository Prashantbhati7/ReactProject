import React ,{useState,useContext} from 'react'
import UserContext from '../context/userContext'

export default function Profile() {
    const {user} = useContext(UserContext);
    console.log("user is ",user);
  return (
     <>
     {user?<div> welcome ! {user.username} </div> : <div> No User Logged in !! </div>}
     </>
  )
}
