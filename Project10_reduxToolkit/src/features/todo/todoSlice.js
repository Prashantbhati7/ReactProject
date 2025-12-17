import { createSlice , nanoid } from "@reduxjs/toolkit";

const initalState = {
    todos:[{id:1,title:"task1 "}]
}

export const todoSlice = createSlice({
    name:'todo',
    initialState:initalState,
    reducers:{
        addtodo:(state,action)=>{  // in context api we weren't writing the definations here but in redux we define the function here only 
            const todo = {
                id:nanoid(),
                title: action.payload
            }
            state.todos.push(todo);
        },        
        removetodo:(state,action)=>{         // state will give the access to the values in initalstate currently , actions provide values like id and all required to do operation like deletion , updation 
            state.todos = state.todos.filter((todo)=>(todo.id!=action.payload))
        },
        updatetodo:(state,action)=>{
            // state.todos = state.todos.map((todo)=>(todo.id===action.payload?({id,title:action.payload}):todo))
            state.todos = state.todos.map((todo)=>{
                
                if (todo.id===action.payload.id){
                    
                    return {id:todo.id,title:action.payload.title};
                }
                else return todo;
            })
        }
        },          
});


export const {addtodo,updatetodo,removetodo} = todoSlice.actions;


export default todoSlice.reducer        