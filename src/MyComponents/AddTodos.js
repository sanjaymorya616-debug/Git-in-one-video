import React, { useState } from 'react'

const AddTodos = (props) => {
        const [title,setTitle] = useState("");
        const [desc,setdesc] = useState("");


    const submit = (e)=>{
        e.preventDefault();
if(!title || !desc){
    alert("title or description can not be blank")
    }
    else{
    props.addTodos(title, desc);
    setTitle("");
    setdesc("");
    }
}
  return (
    <div className='container'>
        <h3 className='text-center my-3' >Add Frontened Topics</h3>
      <form onSubmit ={submit}>
  <div className="mb-3">
    <label htmlFor="title" className="form-label">Topic Name</label>
    <input type="text" value={title} className="form-control" id="title" aria-describedby="emailHelp" onChange={(e)=>setTitle(e.target.value)}/>
    
  </div>
  <div className="mb-3">
    <label htmlFor="desc" className="form-label">Description</label>
    <input type="text" value={desc} className="form-control" id="desc" onChange={(e)=>setdesc(e.target.value)}/>
  </div>
  
  <button type="submit" className="btn btn-sm btn-success">Add Topic</button>
</form>
    </div>
  )
}

export default AddTodos
