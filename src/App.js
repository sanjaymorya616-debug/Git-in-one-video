import logo from './logo.svg';
import './App.css';
import Todos from './MyComponents/todos';
import Header from "./MyComponents/Header";
import Footer from './MyComponents/footer';
import About from "./MyComponents/about";
import React,{useState , useEffect, useEffectEvent} from 'react';
import AddTodos from "./MyComponents/AddTodos";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";



function App() {
  let initTodo;
if (localStorage.getItem("todos")===null) {
  initTodo = [];
}
else{
  initTodo = JSON.parse(localStorage.getItem("todos"))
}
const onDelete =(todo)=>{
  console.log("I m ondelete of todo",todo);

  setTodos(todos.filter((e)=>{
    return e!==todo;
  }));
  console.log("deleted",todos )
  localStorage.setItem("todos" , JSON.stringify(todos));
}

const addTodos = (title,desc)=>{
  console.log(" i am adding this todo",  title , desc)
  let sno;
  if(todos.length==0){
    sno =0;
  }
  else{
   sno =todos[todos.length-1].sno+1;
}
  const myTodo={
    sno: sno,
    title: title,
    desc: desc,
  }
  setTodos([...todos,myTodo]);
  console.log(myTodo);
}

  const [todos,setTodos] = useState( initTodo)

  useEffect(() => {
  localStorage.setItem("todos" , JSON.stringify(todos));
} , [todos])

  return (
  <>
    <Router>
      <Header title="Welcome to Sanjay's Website" searcbar={false} />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <AddTodos addTodos={addTodos} />
              <Todos todos={todos} onDelete={onDelete} />
            </>
          }
        />

        <Route  path="/about" element={<About />} />
      </Routes>

      <Footer />
    </Router>
  </>
  );
}

export default App;
