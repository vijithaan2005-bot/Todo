import React,{useState} from 'react'
import { useSelector,useDispatch } from 'react-redux'
import { addBlog,deleteBlog,editBlog } from './Slice/blogSlice'

function BlogList() {
    const [title,setTitle]=useState('')
    const[content,setContent]=useState('')
    const [Editing,setEditing]=useState(null)
    const blogs=useSelector((state)=>state.blog)
    const dispatch=useDispatch()
    const handleAddOrUpdate=()=>{
        if(title&&content){
            if(Editing){
                dispatch(editBlog({id:Editing,newTitle:title,newContent:content}))
                setEditing(null)
            }
            else{
                dispatch(addBlog({id:Date.now(),title,content}))
            }
            setTitle('')
            setContent('')
            
        }
    }
    const handleEdit=(id,title,content)=>{
        setEditing(id)
        setTitle(title)
        setContent(content)
    }
    const handleDelete=(id)=>{
        dispatch(deleteBlog(id))
    }
  return (
    <div>
        <h2>{Editing? "Edit Blog Post": "Create a New Blog Post"}</h2>
        <input type="text" placeholder='Blog Title' value={title} onChange={(e)=>setTitle(e.target.value)} />
        <textarea placeholder='Write your content here' value={content}></textarea>
        <button onClick={handleAddOrUpdate}>{Editing? "Update Blog Post" : "Add Blog Post"}</button>
        <h2>All Blog Posts</h2>
        <ul>
            {blogs.map((blog)=>{
                <li key={blog.id}>
                    <h3>title</h3>
                    <p>content</p>
                    <button onClick={()=>handleDelete(blog.id)}>Delete</button>
                    <button onClick={()=>handleEdit(blog.id,title,content)}>Edit</button>
                </li>
            })}
        </ul>
    </div>
  )
}

export default BlogList