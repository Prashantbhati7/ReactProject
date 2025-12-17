const LoginPage = ()=>{
    return (
        <div className="h-[80vh] flex p-5  justify-center">
        <form  className=" h-[80%] border p-5 rounded-xl border-b-fuchsia-100 fixed "> 
            <div className="usename my-5"> 
                <label htmlFor="username " className="pr-4">Enter Username</label>
                <input type="text" id="username" placeholder="enter username" />
            </div>
            <div className="email py-5">
                <label htmlFor="email" className="pr-3">Enter Username</label>
                <input type="text" id="email" placeholder="enter email" />
            </div>
        </form>
        </div>
    )
}

export default LoginPage;