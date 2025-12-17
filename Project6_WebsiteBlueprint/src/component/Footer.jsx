
function Footer() {
    return (
        <div className="h-[200px] text-white ">
            <hr />
            <div className="top h-[150px] flex justify-around mx-20">
                <div className="logo flex justify-center items-center text-5xl w-1/2">Your Logo </div>
                <div className="rightportion pt-4 w-1/2 flex justify-around">
                    <div className="resources flex flex-col justify-around ">
                        <div className="resource">Resources</div>
                        <div className="Home">Home</div>
                        <div className="about">About</div>
                    </div>
                    <div className="Follow up flex flex-col justify-around">
                        <div>Follow Us</div>
                        <div>Github</div>
                        <div>Discord</div>
                    </div>
                    <div className="legal flex flex-col justify-around">
                        <div>Legal</div>
                        <div>Privacy Policy</div>
                        <div>terms and Conditions</div>
                    </div>
                </div>
            </div>
            <div className="bottom mx-20 flex justify-between">
                <div className="rights">All rights reserved</div>
                <div className="links">Social Media Links </div>
            </div>
            <hr />  
        </div>
    )
}

export default Footer
