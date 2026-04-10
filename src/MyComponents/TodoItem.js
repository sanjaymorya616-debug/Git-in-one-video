import React from 'react'

const TodoItem = ({todo, onDelete}) => {
  return (
    <>
    <div>
       <h4> {todo.sno}</h4>
      <h3>{todo.title}</h3>
     <p> {todo.desc} </p>
     <button className='btn btn-sm btn-danger' onClick={()=>{onDelete(todo)}}> Delete </button>
    </div>
    <hr />
    </>
  )
}

export default TodoItem
