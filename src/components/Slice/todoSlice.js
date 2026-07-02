
import {createSlice} from '@reduxjs/toolkit'

const initialState=[]
const todoSlice=createSlice({
    name:'todo',
    initialState,
    reducers:{
        addValue(state,action){
            state.push(action.payload)
        },
        deleteValue(state,action){
            const delIndex=action.payload
            return state.filter((_,index)=>index!==delIndex)
        }
    }
})
export const{addValue,deleteValue}=todoSlice.actions
export default todoSlice.reducer