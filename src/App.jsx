import React, { useReducer, useState } from 'react'

const initialvalue={
  todos:[]
}
const reducerfunction=(state,action)=>{
  switch(action.type){
    case "add":
      return {
        todos:[...state.todos,{id:Date.now(),text:action.payload,completed:false}]
      }
    case "delete":
      return{
        todos:state.todos.filter((t)=>t.id != action.payload)
      }
    case "toggle":
      return {
        todos:state.todos.map((m)=>m.id === action.payload ? {...m , completed:!m.completed}:m)
      }
    default:
      return state
  }

}


export const App = () => {
  const[state,dispatch]=useReducer(reducerfunction,initialvalue)
  const[input,setinput]=useState("")
  const handledata=()=>{
  dispatch({type:"add",payload:input})
  setinput("")
}
  return (
    <div>
      <h1>todo list</h1>
      <input type="text" name="input" placeholder='enter a task'onChange={(e)=>setinput(e.target.value)} value={input}/>
      <button onClick={handledata}>add</button>
      {state.todos.map((todo)=>{
        return(
          <>
          <h1  style={{
                textDecoration: todo.completed ? "line-through" : "none",
                cursor: "pointer",
                marginRight: "10px",
              }}>{todo.text}</h1>
          <button onClick={()=>dispatch({type:"toggle",payload:todo.id})} >complete</button>
          <button onClick={()=>dispatch({type:"delete",payload:todo.id})}>delete</button>
          </>
        )
      })}
    </div>
  )
}




