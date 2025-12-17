import { useState } from "react"


import { useSelector,useDispatch } from "react-redux";
import { addtodo } from "./features/todo/todoslice";
import Todo_bar from "./Todo_bar";


function App() {

  const todos = useSelector((state)=> state.todos);
  console.log(todos);

  const [inputtask,setinputtask] = useState("");
  const dispatch = useDispatch();
  const handleinputchange = (e)=>{
    setinputtask(e.target.value);
  }
  const handleAddtask = (e)=>{
    
      dispatch(addtodo(inputtask))
      setinputtask("");
  }
  return (
   
    <div className="min-h-screen text-white text-center bg-black">
        this is Redux Based todo 
      <div className="form max-w-3xl mx-auto py-10">
          <div className="input h-12 flex gap-2">
              <input type="text" value={inputtask} onChange={handleinputchange} className="w-full pl-4 text-black bg-amber-200 rounded-2xl shadow-lg hover:shadow-blue-300  h-full" placeholder="Enter task To add " />
              <button className="bg-red-400 px-5 border rounded-2xl transition delay-100 duration-200 ease-in-out shadow-lg active:scale-50 hover:shadow-red-400" 
              onClick={handleAddtask}>Add </button>
          </div>
      </div>
      <ul className="todos">
        {todos.map((todo)=>(<Todo_bar key={todo.id} todo={todo}> </Todo_bar>))}
      </ul>
    </div>

  )
}

export default App
