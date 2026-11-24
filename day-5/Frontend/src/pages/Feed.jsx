import React, { useEffect, useState } from 'react'
import axios from "axios"
function Feed() {
  const [post, setPost] = useState([
    {
     _id:"1",
     image:"https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/Image_created_with_a_mobile_phone.png/250px-Image_created_with_a_mobile_phone.png?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail",
     caption:"Thubmnail"
    },
   
  ])

  useEffect(() => {
    axios.get("http://localhost:3000/posts")
    .then((res)=>{
      setPost(res.data.posts)
    })
  },[])
  
  return (
    <section className='flex justify-center'>
<div className='bg-white w-full flex flex-wrap gap-20 items-center justify-start'>

      {post.length> 0 ?(
        post.map((post)=>(
          <div className='flex flex-col rounded-lg m-2 overflow-scroll bg-amber-100 items-center  top-0 p-4 gap-3 min-h-130 h-fit' key={post._id}>
            <img className='w-full rounded-lg h-90 border-2 border-amber-100 ' src={post.image} alt={post.caption} />
            <p className='bg-amber-100 w-full  text-amber-900 px-15 py-1 font-medium'>{post.caption}</p>
          </div>
        ))
      ):(
        <h1>No post Availble</h1>
      )}

      </div>
    </section>
  )
}

export default Feed