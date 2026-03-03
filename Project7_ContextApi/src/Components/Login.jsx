import React,{useState,useContext} from 'react'
import UserContext from '../context/userContext'
import { Link } from 'react-router-dom';

function Login() {
    const [username, setUsername] = useState("");
    const [pass, setPass] = useState("")

    const  {setuser,user} = useContext(UserContext);
    const handlesubmit = (e)=>{
        e.preventDefault();
        setuser({username,pass});
    }
  return (
    <div>
      <h2>Login</h2>
       <div className="h-[80vh] flex flex-col p-5  justify-center">
            <div className="usename my-5"> 
                <label htmlFor="username " className="pr-4">Enter Username</label>
                <input type="text" id="username" value={username} onChange={(e)=> setUsername(e.target.value)} placeholder="enter username" />
            </div>
            <div className="password py-5">
                <label htmlFor="password" className="pr-3">Enter password</label>
                <input type="text" id="password" value={pass} onChange={(e)=> setPass(e.target.value)} placeholder="enter password" />
            </div>
            <button className='border border-amber-300 bg-blue-500 transition delay-100 duration-300 ease-in-out active:scale-50' onClick={handlesubmit}>Login </button>
        </div>
      <Link to="/profile">Profile</Link>
      <br />
      <Link to="/otherpage">OtherPage</Link>
    </div>
  )
}

export default Login
