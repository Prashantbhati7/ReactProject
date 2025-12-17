import React, { useState } from 'react'
import { useDispatch,useSelector } from 'react-redux';
import { updatetodo,removetodo } from './features/todo/todoslice';

export default function Todo_bar({todo}) {
    const [update,setupdate] = useState(false);
    const [input,setinput] = useState(todo.title);
    const dispatch = useDispatch();
    const handlechange=(e)=>{
        setinput((prev)=>e.target.value);
    }
    const handleupdate = ()=>{
        if (update){
            console.log("updating the todos using dispatch ");

            dispatch(updatetodo({id:todo.id,title:input}));
        }
        setupdate((prev)=> !prev);
    }
    
  return (
    <div className='bg-pink-200 py-3 rounded-lg shadow-lg shadow-blue-300/50 max-w-4xl mx-auto justify-around flex '>
        
         <input type="text" className={`${update?"bg-zinc-200 underline italic outline-2 outline-lime-500 rounded-sm ":"bg-transparent"} font-bold text-black px-2`} value={input} onChange={handlechange}  disabled={!update} />
          <button onClick={handleupdate} className='bg-zinc-500 border rounded-sm px-3' > {update?"💾":"✏️"} </button>
         <div className="delete border border-red-500 rounded-lg px-4 cursor-pointer 
         transition shadow-lg delay-100 duration-300 ease-in-out hover:shadow-red-600/50  text-black" onClick={()=> ( dispatch(removetodo(todo.id)))} > delete </div>
    </div>
  )
}
