import React, { useState } from 'react'
import { useTodo } from '../context/index.js';



function TaskBar({todo}) {
    const {updateTodo,deleteTodo,toggleCompleted} = useTodo();
    const [isTodoEditable,setIsTodoEditable] = useState(false);
    const [todoMsg,setTodoMsg] = useState(todo.title);
    


    const editTodo = ()=>{
        updateTodo(todo.id,{...todo,title:todoMsg});
        setIsTodoEditable(false);
    }

    const toggleComplete = ()=>{
        toggleCompleted(todo.id);
    }
    
  return (
     <div
            className={`flex border border-black/10 rounded-lg px-3 py-1.5 gap-x-3 shadow-sm shadow-white/50 duration-300  text-black ${
                todo.completed ? "bg-[#bcd6a5]" : "bg-[#b199c4]"
            }`}
        >
            <input
                type="checkbox"
                className="cursor-pointer mt-2"
                checked={todo.completed}
                onChange={toggleComplete}
            />
            <input
                type="text"
                className={`border outline-none w-full bg-transparent rounded-lg ${
                    isTodoEditable ? "border-black/10 px-2" : "border-transparent"
                } ${todo.completed ? "line-through italic" : ""}`}
                value={todoMsg}
                onChange={(e) => setTodoMsg(e.target.value)}
               
                disabled={!isTodoEditable}
            />
            {/* Edit, Save Button */}
            <button
                className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0 disabled:opacity-50"
                onClick={() => {
                    if (todo.completed) return;

                    if (isTodoEditable) {
                        editTodo();
                    } else setIsTodoEditable((prev) => !prev);
                }}
                disabled={todo.completed}
            >
                {isTodoEditable ? "📁" : "✏️"}
            </button>
            {/* Delete Todo Button */}
            <button
                className="inline-flex w-8 h-8 rounded-lg text-sm border border-black/10 justify-center items-center bg-gray-50 hover:bg-gray-100 shrink-0"
                onClick={() => deleteTodo(todo.id)}
            >
                ❌
            </button>
        </div>
  )
}

export default TaskBar;
