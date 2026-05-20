import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import { v4 as uuidv4 } from "uuid";
import { FaEdit } from "react-icons/fa";
import deleteAll from './assets/deleteAll.svg'
import { MdDeleteForever } from "react-icons/md";
import { MdOutlineDeleteSweep } from "react-icons/md";
import PopUp from './components/PopUp';
import PopUpClear from './components/PopUpClear';


function App() {
  const [todo, setTodo] = useState("")
  const [finished, setFinished] = useState(true);
  const [clear, setClear] = useState(false);
  const [deleteId, setDeleteId] = useState(null)
  const [todos, setTodos] = useState(()=>{
        let todosStored = JSON.parse(localStorage.getItem("todos"));
          return todosStored? todosStored: [];
       //when you get from local storage this is outside rendering job ,as well as you have to set this get as todos (array) 
       }) ;

  
  useEffect(() => {
    localStorage.setItem("todos",JSON.stringify(todos))    
  }, [todos])

  function  clearStorage (e, isClear) {
    if(isClear){
    localStorage.clear()   
    setTodos([])
    setClear(false) 
    }
    else{
      return;
    }
  }

  

  // // /*-----------Local Storage----------*/
  // function saveToLocal(){
  //   localStorage.setItem("todos",JSON.stringify(todos))
  // }

  /*-----------ADD----------*/
  const handleAdd = () => {
    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("");
    
  }

  const handleKeydown = (e) => {
    if (e.key === "Enter") {

      handleAdd();
    }
  }
  /*-----------Edit----------*/
  const handleEdit = (e, id) => {
                                                       // let newArr = todos.filter(items => items.id === id); //array of items as object when the condition is true
    let newArr = todos.find(items => items.id === id); //array of items as object when the condition is true
    setTodo(newArr.todo)                               //the newArr[0] is an object and todo is a property in that object
      let newTodos = todos.filter(items =>{
        return items.id !== id
      })
      setTodos(newTodos)
      
  }

  /*-----------Delete----------*/

  const handleDelete = (e, id) => {
      setDeleteId(id);
 }

 function deleteConfirmed(e,id){
    let removeIndex = todos.findIndex(ele => { //finding index of the particular id 
      return ele.id === id;
    })
    const newTodos = todos.filter((items, index) => index !== removeIndex)// best is to use filter it take 3 params one is index , we can use _ in place of items as it is of no need _ means ignore
    setTodos(newTodos);
    // setDeleteId(null);
  }
   
  /*-----------Input Change ----------*/
  const handleChange = (e) => {
    setTodo(e.target.value);
  }

  /*-----------Checkboxs----------*/
  const handleCheckbox = (e) => {
    let id = e.target.name
    
    //let index = todos.findIndex((items =>{
    // return items.id === id})) on this condition return index
    // todos.forEach((ele) for each loop chnges the original array and this is direct mutating state but react works well with immutable objects 
    let newTodos = todos.map((ele) => {
      if (ele.id === id) {
        return {
          ...ele,
          isCompleted: !ele.isCompleted
        };
      }
      else {                           //else is important where id didnot match we need those elements back
        return {
          ...ele
        };
      }

    })
    setTodos(newTodos); //newTodos create new refrence hence re render
    }

  /*-----------unShow Finished Toggle----------*/
const unShowFinished=(e)=>{
  setFinished(!finished)

}


  return (
    <>
      <Navbar />

      <div className="text-navy bg-body-tertiary border-bottom border-dark border-top  border-3 text-center my-2 py-2 p-md-3 ">
        <div className='container-sm'>
        <div className='d-flex flex-wrap fw-bold gap-2 justify-content-center align-items-center'>
          
          <h5 className='app-text'>Add ToDo</h5>
          <input className="flex-grow-1" onKeyDown={handleKeydown} onChange={handleChange} type='text' value={todo}></input>
          <button className='btn flex-grow-1 flex-sm-grow-0 text-white bg-app show-border' disabled={todo.length<1}  onClick={handleAdd}>Save</button>
        </div>
      </div>
      </div>
      <div className='text-navy mt-3 text-center'>
        <h4 className='app-text'>My Todos List</h4>
      </div>
      <section className='todo-container  min-vh-70 overflow-y-auto bg-app px-md-3 py-md-3 py-2 mx-auto my-3'>
      <div className='d-flex align-items-center justify-content-md-between justify-content-around py-1 my-md-5 show-border'>
        <div><input className="ms-4  border-success " type='checkbox' checked={finished} onChange={unShowFinished}></input><span className='mx-1 mt-lg-0 mt-2 text-white fst-italic app-text'>Show Finished</span></div><button onClick={(e)=>{setClear(true)}} className='btn-clear me-3 my-1'data-bs-toggle="modal" data-bs-target="#popUpClear"><img src={deleteAll} className='bg-info me-3 mb-1' ></img></button>
      </div>
      {todos.map((obj) => {
        return (finished || !obj.isCompleted) && <div key={obj.id} className={obj.isCompleted?'todos bg-voilet rounded-pill d-flex justify-content-between py-1 my-3 opacity-50  flex-wrap app-text align-items-center':'app-text flex-wrap todos bg-voilet rounded-pill d-flex justify-content-between align-items-center py-1 my-3'}>
          <div className='todo d-flex align-items-center text-white ms-4 app-text '><input className=" mx-2" name={obj.id} type='checkbox' onChange={handleCheckbox}></input><span className={obj.isCompleted ? "text-decoration-line-through text-white opacity-50 app-text" : ""}>{obj.todo}</span></div>
          <div className=' d-flex flex-wrap'>
            <button className='btn btn-success mx-2 rounded-4 d-flex align-items-center gap-2' onClick={(e) => handleDelete(e, obj.id)} data-bs-toggle="modal" data-bs-target="#popUp"><MdDeleteForever /><span className='d-none d-md-inline'>Delete</span></button>
            <button className='btn btn-success me-3 rounded-4 d-flex align-items-center gap-2' onClick={(e) => handleEdit(e, obj.id)}><FaEdit /><span className='d-none d-md-inline'>Edit</span></button>
          </div>
        </div>
        
      })}

</section>

      <div className="ticks"></div>
      <PopUp deleteId = {deleteId} isConfirmed ={deleteConfirmed} />
        <PopUpClear isClear={clear} clearStorage={clearStorage}/>
       <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
