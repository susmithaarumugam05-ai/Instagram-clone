import React from 'react'
import {useState, useEffect} from 'react'
import axios from 'axios'

function Suggestions() {
    const[suggestions, setSuggestion]=useState([])
    const[profile, setProfile]=useState([])
         useEffect(()=>{
            fetch('http://localhost:3000/profile')
            .then(data=>data.json())
            .then(data=>setProfile(data))
            .catch(err=>console.log(err))



             fetch('http://localhost:3000/suggestions')
            .then(data=>data.json())
            .then(data=>setSuggestion(data))
            .catch(err=>console.log(err))
            

        },[])


        const handleFollow=async(id,username,profilePic)=>{
          axios.post('http://localhost:3000/followers',{"id":id,"username":username,"profilePic":profilePic})
          .then(alert('followed'))
          .catch(err=>console.log(err))
        }

  return (
    <div>
        <div className="suggestions w-75 m-4">
                 {profile ?
        <div className="d-flex">
            <img className="rounded-circle dp"src={profile.profilePic} alt="profilepic"/>
          <h5 className="fs-6">{profile.username}</h5>
          <small className="ms-auto text-primary">Switch</small>

          </div>
   :
   <p>Loading</p>  }
   <div className='d-flex'>
    <p>Suggested for you</p>
   <b className="ms-auto">See All</b>

      </div>

 {suggestions.length>0 ? (
        <div>
        {suggestions.map((suggestion)=>(
          <div  key={suggestion.id}>
            <div className="d-flex">
            <img className="rounded-circle dp"src={suggestion.profilePic} alt="profilepic"/>
          <h5 className="fs-6">{suggestion.username}</h5>
          <a className="ms-auto text-primary"onClick={()=>{handleFollow(suggestion.id,suggestion.username,suggestion.profilePic)}}>Follow</a>
      
          </div>
         
          </div>
        ))}
    
      </div>
      ):(
        <div>
          Loading
          </div>
      )}



            
</div>
        </div>
  )
        
}

export default Suggestions