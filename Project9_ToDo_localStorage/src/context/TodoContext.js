import { useContext,createContext } from "react";


export const TodoContext = createContext({
    todos:[
        {id:1,title:"task 1",completed:false}
    ],
    addTodo:((todo)=>{}),
    updateTodo:(id,newtodo)=>{},
    deleteTodo:(id)=>{},
    toggleCompleted:(id)=>{}
})


export const useTodo = ()=> useContext(TodoContext);

export const TodoProvider = TodoContext.Provider;