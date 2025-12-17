import { Link } from "react-router-dom";

const Navbar = ()=>{
    return (
        <div className="flex justify-evenly  items-center h-16 bg-neutral-300">
        <div className="left text-5xl text-center text-emerald-800 w-1/3">Your Logo</div>
        <div className="center flex justify-evenly text-black w-1/3">
        <div className="home">
            <Link to={'/'}>
            Home
            </Link>
            </div>
        <div className="about"> <Link to={'/about'}> About </Link> </div>
        <div className="contact"> <Link to ={'/contact'} > Contact</Link> </div>
        <div className="github"> <Link to={'/github'}> Github </Link></div>
        </div>
        <div className="right flex justify-center gap-5 w-1/3 text-black">
        <div className="login"> <Link to='/auth/login'>Login</Link></div>
        
        <div className="started bg-amber-700 rounded-xl px-5 py-2">Get Started </div>
        </div>
        </div>
    )
}

export default Navbar;