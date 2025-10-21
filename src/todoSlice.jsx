import {createSlice} from '@reduxjs/toolkit'
const todoSlice=createSlice({
    name:'todo',
    initialState:{
        id:null,
        tasks:[]
    },
    reducers:{
       add:(state,action)=>{state.tasks.push({id:Date.now(),task:action.payload})},
       del:(state,action)=>{state.tasks=state.tasks.filter((val)=>val.id!==action.payload)},
       edit:(state,action)=>{
         const{id,newTask}=action.payload
         const editId=state.tasks.find((val)=>val.id===id)
         if(editId){
            editId.task=newTask
         }
       }
    }
})
export default todoSlice.reducer
export const {add,del,edit}=todoSlice.actions