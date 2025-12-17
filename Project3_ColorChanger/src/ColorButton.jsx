import React from 'react'

function ColorButton({color,bgupdaterfunction}) {
    const handleclick = (e) =>{
        console.log(e.target.innerText);
        bgupdaterfunction((e.target.innerText))
    }
    console.log(`bg-${color}-500`);

    return (
        <>
       <div style={{backgroundColor:color}} className={`border-2 flex text-white justify-center items-center rounded-xl h-[50px] w-[70px] border-white-700`} onClick={handleclick}> {color}</div>
       
       </>
    )
}

export default ColorButton;
