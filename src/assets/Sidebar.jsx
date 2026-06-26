import React from 'react'
import {useNavigate} from 'react-router-dom'

function Sidebar() {
  const navigate=useNavigate();
  return (
    <div className="position-fixed top-0 start-0 m-3" style={{ width: "220px" }}>
      <div className=" d-flex flex-column gap-3">
          <img className="logo"src="src\assets\insta_text.png"/>
        <div><i className="bi bi-house-door"></i>Home</div>
        <div><i className="bi bi-search"></i>Search</div>
        <div><i className="bi bi-compass"></i>Explore</div>
        <div><i className="bi bi-file-play"></i>Reels</div>
        <div><i className="bi bi-chat-dots"></i>Messages</div>
        <div><i className="bi bi-heart"></i>Notifications</div>
        <div><i className="bi bi-plus-square"></i>Create</div>
        <div onClick={()=>{navigate('/Profile')}}><i className="bi bi-person-circle"></i>Profile</div>
    </div>
    <div className=" d-flex flex-column gap-3 bottom position-0 position-fixed bottom-0">
        <div><i className="bi bi-threads"></i>Threads</div>
        <div><i className="bi bi-list"></i>More</div>
    </div>

    </div>
  

    
      
    
  )
}

export default Sidebar