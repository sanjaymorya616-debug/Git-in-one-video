import React from 'react';
import TodoItem from "../MyComponents/TodoItem";

const todos = (props) => {
    let myStyle = {
        minheight : "70vh",
        margin : "40px auto"
    }
  return (
    <div className="Container " style={myStyle}>
      <h3 className="text-center my-3"> Frontened Topic List </h3>
      {props.todos.length===0? "No Todos to display":
     props.todos.map((todo , index ) =>{
    return <TodoItem  todo = {todo} key={index} onDelete={props.onDelete}/>})}
      
      {/* <TodoItem todo = {props.todos[1]}/>
      <TodoItem todo = {props.todos[2]}/> */}
    </div>
  )
}

export default todos;
