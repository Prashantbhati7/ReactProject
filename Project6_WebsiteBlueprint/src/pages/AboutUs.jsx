import React from 'react'

function AboutUs() {
    return (
        <div className=' text-amber-300'>
                <div className="upper flex justify-between">
                    <div className="left 1/4"> 
                        <img src="https://images.unsplash.com/photo-1764824079325-f040ea98e09e?q=80&w=1015&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" className="aboutus" />
                    </div>
                    <div className='w-1/4'></div>
                    <div className="right w-2/4 p-10"> 
                            <h1 className='text-6xl '>Heading</h1>
                            <p className='px-10 text-4xl'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Explicabo eligendi debitis repellat, earum quaerat voluptatibus accusantium. Numquam quam tempora iusto quae aspernatur libero, neque porro assumenda ipsum quasi iure aliquid pariatur eaque mollitia est cum in laboriosam velit natus possimus!</p>
                    </div>
                </div>
                <div className="lower">
                    <div className="p1"></div>
                    <div className="p2"></div>
                </div>
        </div>
    )
}

export default AboutUs
