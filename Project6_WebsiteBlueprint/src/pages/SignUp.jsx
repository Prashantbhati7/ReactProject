const SignUp = ()=>{
    return (
        <form className="flex flex-col justify-center gap-5 items-center"> 
            
            <div className="email">
                <label htmlFor="email">Enter Username</label>
                <input type="text" id="email" placeholder="enter email" />
            </div>
            <div className="password">
                <label htmlFor="password">Enter Password</label>
                <input type="password" id="password" placeholder="enter Password" />
            </div>
        </form>
    )
}

export default SignUp;