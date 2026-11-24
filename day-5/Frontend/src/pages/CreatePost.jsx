import React from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'


function CreatePost() {


  const navigate = useNavigate()
  const handleSubmit = async (e)=>{
    e.preventDefault()
 
    const formData = new FormData(e.target)

    axios.post("http://localhost:3000/create-post", formData)
    .then((res)=>{
      navigate("/feed")
    })
    .catch((err)=>{
      console.log(err)
      alert("Error creating post")
    })
  }

  return (
    <section className="flex flex-col items-center justify-center h-full w-full bg-amber-50">
         <h1>Create Post</h1>
         <form onSubmit={handleSubmit} className="flex flex-col justify-center gap-2 items-center h-full w-full bg-amber-100">
            <input className="w-90 mx-10 px-10 rounded-xl border" type="file" name='file' accept='image/*' />
            <input className="w-90 mx-10 px-10 rounded-xl border" type="text" name='caption' placeholder='Enter Caption' required />
            <button  className='p-4 py-2  bg-green-700 text-white border rounded-xl cursor-pointer' type='submit'>Submit</button>
         </form>
    </section>
  )
}

export default CreatePost