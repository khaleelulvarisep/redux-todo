import { useState } from 'react'
import{useSelector,useDispatch} from 'react-redux'
import { add,del,edit } from './todoSlice'
function App() {
const [text,setText]=useState('')
const[editId,setEditId]=useState(null)
const tasks=useSelector((state)=>state.todo.tasks)
const dispatch=useDispatch()
const AddEdit=()=>{
  if(text.trim()==='')return
  if(editId){
    dispatch(edit({id:editId,newTask:text}));
    setText('');
    setEditId(null);
  }else{
    dispatch(add(text));
    setText('')
  }
}
  return (
    <>
      <input value={text} onChange={(e)=>setText(e.target.value)}></input>
      <button onClick={AddEdit}>
            {editId?'update':'Add'}
      </button>
      <ul>
        {tasks.map((val)=><li>{val.task}
          <button onClick={()=>dispatch(del(val.id))}>Delete</button>
          <button onClick={()=>{setEditId(val.id);setText(val.task)}}>Edit</button>
        </li>)}
      </ul>
      
    </>
  )
}

export default App
