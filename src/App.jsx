import { useEffect, useState } from 'react'
import Navbar from './Components/Navbar'
import './App.css'
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { v4 as uuidv4 } from 'uuid';

function App() {

  const [todo,setTodo] = useState("")
  const [todos,setTodos] = useState([])
  const [showfinished, setShowfinished] = useState(false)

  useEffect(()=>{
    let todoString = localStorage.getItem("todos")
    if(!todoString){
      let todos = JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }
    
  },[])

  const saveToLS = (data) => {
    localStorage.setItem("todos",JSON.stringify(todos))
  }
  const handleEdit = (e,id) => {
   let t = todos.filter(i=>i.id===id)
   setTodo(t[0].todo)
   let newTodos = todos.filter(item=>{return item.id!==id})
    setTodos(newTodos)
    saveToLS()
  }
  const handleDelete = (e,id) => {
    let newTodos = todos.filter(item=>{return item.id!==id})
    setTodos(newTodos)
    saveToLS()
  }
  const handleAdd = () => {
    setTodos([...todos,{id:uuidv4(), todo, iscompleted:false}])
    setTodo("")
    saveToLS()
  }
  const handleChange = (e) => {
    setTodo(e.target.value)
  }

  const handleCheckbox = (e) => {
    let id = e.target.name
    let index = todos.findIndex(item=>{return item.id===id})
    let newTodos = [...todos]
    newTodos[index].iscompleted = !newTodos[index].iscompleted
    setTodos(newTodos)
    saveToLS()
  }

  const togglefinished = () => {
    setShowfinished(!showfinished)
  }

  return (
    <>
    <Navbar />
    <div className='mx-3 md:container md:mx-auto my-5 rounded-xl p-5 bg-violet-100 min-h-[80vh] md:w-[35%]'>
    <h1 className='text-bold text-center text-2xl'>iTask - Manage your todos at one place</h1>
      <div className="addTodo my-5 flex flex-col gap-4">
        <h2 className='text-xl font-bold'>Add a Todo</h2>
        <div className='flex'>
        <input onChange={handleChange} value={todo} type="text" className='w-full bg-white rounded text-black' />
        <button onClick={handleAdd} disabled={todo.length<=3} className='bg-violet-700 hover:bg-violet-800 p-2 py-1 text-sm font-bold text-white rounded-md mx-2'>Save</button>
      </div>
      </div>
      <input className='my-4' onChange={togglefinished} type="checkbox" checked={showfinished} /> Show Finished Todos
      <div className="text-xl font-bold">Yours Todos</div>
      <div className="todos">
        {todos.length===0 && <div className='m-5'>No Todos to display</div>}
        {todos.map(item=>{
        return (showfinished || !item.iscompleted) &&  <div key={item.id} className="todo flex my-3 justify-between">
          <div className='flex gap-5'>
          <input name={item.id} onChange={handleCheckbox} type="checkbox" checked={item.iscompleted} />
          <div className={item.iscompleted?"line-through":""}>{item.todo}</div>
          </div>
          <div className="button flex h-full">
            <button onClick={(e)=>{handleEdit(e,  item.id)}} className='bg-violet-700 hover:bg-violet-800 p-2 py-1 text-sm font-bold text-white rounded-md mx-1'><FaEdit /></button>
            <button onClick={(e) => {handleDelete(e,  item.id)}} className='bg-violet-700 hover:bg-violet-800 p-2 py-1 text-sm font-bold text-white rounded-md mx-1'><MdDelete /></button>
          </div>
        </div>
        })}
      </div>
      </div>   
    </>
  )
}

export default App
