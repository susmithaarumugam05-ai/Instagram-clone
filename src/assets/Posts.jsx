import React from 'react'
import {useState,useEffect} from 'react'

function Posts() {
  const[posts, setPosts]=useState([])
  useEffect(()=>{
    fetch('http://localhost:3000/posts')
    .then((data)=>data.json())
    .then(data=>setPosts(data))
    .catch(err=>console.log(err))
  },[])
  return (
    <div className="d-flex justify-content-center">
      {posts.length>0 ? (
        <div>
        {posts.map((post)=>(
          <div className="my-3" key={post.id}>
            <div className="d-flex">
            <img className="rounded-circle dp"src={post.profilePic} alt="profilepic"/>
          <h5 className="fs-6">{post.username}</h5>
      
          </div>
          <div>
            <img className="image"src={post.image} alt="image"/>
            </div>
            <div>
              <i className="bi bi-heart"></i>
              <i className="bi bi-chat"></i>
              <i className="bi bi-send"></i>
            </div>
            <div>
              <b>{post.likes} Likes</b>
              <p>{post.caption}</p>
              </div>
          </div>
        ))}
    
      </div>
      ):(
        <div>
          Loading posts
          </div>
      )}
    </div>
    
  )
}

export default Posts