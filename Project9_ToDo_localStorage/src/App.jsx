
import React, { useEffect, useState } from "react"
import { TodoProvider } from "./context";
import { TaskBar } from "./components";


function App() {
  const [todos,settodos]  = useState([]);
  const [inputtask,setinputtask] = useState("");
  const handleinputchange = (e)=>{
    setinputtask(e.target.value);
  }
  const handleAddtask = (e)=>{
      if (!inputtask || inputtask.length <= 0 ) return ;
      console.log(inputtask);
      addTodo(inputtask);
      setinputtask("");
  }
  const addTodo = (task) =>{
      settodos((prev)=>{
          return [{id:Date.now(),title:task,completed:false},...prev];
      })
  }
  const updateTodo = (id,newtodo)=>{
    settodos((prev)=>{
      return prev.map((prevtodo)=>(prevtodo.id===id)?newtodo:prevtodo);
    })
  }
  const deleteTodo = (id)=>{
    settodos((prev)=>{
      return  prev.filter((prevtodo)=>{
         if (prevtodo.id!=id) return prevtodo;
      })
    })
  }
  const toggleCompleted = (id)=>{
      settodos((prev)=>{
        return prev.map((prevtodo)=> {
          if (prevtodo.id===id){
              return {...prevtodo,completed:!prevtodo.completed};
          }
          else return prevtodo;
        })
      })
  }

  useEffect(() => {
   // const todosString = localStorage.getItem("todos");
    const stored = localStorage.getItem("todos");
    if (stored) {
      settodos(JSON.parse(stored));
    }

   // const TodosJson = JSON.parse(todosString);
   // console.log("useEffect loaded todos ",TodosJson);
    settodos(TodosJson);
  },[])

  useEffect(()=>{
    localStorage.setItem("todos",JSON.stringify(todos));
  },[todos])
  
  return (
    <TodoProvider value={{todos,addTodo,updateTodo,deleteTodo,toggleCompleted}}>
       <div className="page min-h-screen py-8 bg-[#212121]">
        <div className="heading text-center  text-5xl text-white  font-bold">Manage Todos </div>
        <div className="form max-w-3xl mx-auto py-10">
           <div className="input h-12 flex gap-2">
            <input type="text" value={inputtask} onChange={handleinputchange} className="w-full rounded-2xl shadow-lg hover:shadow-blue-300  h-full bg-zinc-100 " placeholder="Enter task To add " />
            <button className="bg-red-400 px-5 border rounded-2xl transition delay-100 duration-200 ease-in-out shadow-lg active:scale-50 hover:shadow-red-400" 
            onClick={handleAddtask}>Add </button>
           </div>
        </div>
        <div className="tasklist max-w-4xl gap-5 flex flex-col flex-wrap mx-auto px-">
              {todos.map((todo)=>(<TaskBar key={todo.id} todo={todo}></TaskBar>))}
        </div>
       </div>
    </TodoProvider>
  )
}

export default App
