import { createSlice } from "@reduxjs/toolkit";
const initialState=[]
const blogSlice=createSlice({
    name:'blogs',
    initialState,
    reducers:{
        addBlog(state,action){
            state.push(action.payload)
        },
        deleteBlog(state,action){
            const isToDelete=action.payload
            return state.filter(blog=>blog.id!==idToDelete)
        },
        editBlog(state,action){
            const{id,newContent}=action.payload;
            const blogIndex=state.findIndex(blog=>blog.id===id)
            if(blogIndex!==-1){
                state[blogIndex].content=newContent
            }
        }
    }
})
export const{addBlog,deleteBlog,editBlog}=blogSlice.actions
export default blogSlice.reducer