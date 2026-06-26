import React from 'react'
import axios from 'axios'
import {useState,useEffect} from 'react'
function Profile() {
    const [profile, setProfile]=useState(null)
    const[followers,setFollowers]=useState([])
    const[unfollowed,setUnfollowed]=useState(0)
    useEffect(()=>{
        axios.get('http://localhost:3000/profile')
        .then(data=>setProfile(data.data))
        .catch(err=>console.log(err))

        axios.get('http://localhost:3000/followers')
        .then(data=>setFollowers(data.data))
        .catch(err=>console.log(err))
    },[unfollowed])
    function HandleOnChange(e){
        setProfile(prev=>({
            ...prev,
            [e.target.name]: e.target.value
     } ))
    }
    const handleUpdate=async()=>{
        axios.put('http://localhost:3000/profile',profile)
        .then(console.log("updated"))
        .catch(err=>console.log(err))
    }

    const handleUnFollow=async(id)=>{
        axios.delete(`http://localhost:3000/followers/${id}`)
        .then(alert('unFollowed'))
        .then(setUnfollowed(!unfollowed))
        .catch(err=>console.log(err))
    }
  return (

    <div className='m-5'>
        {profile ?(
            <div>
           <div> <img src={profile.profilePic} className='rounded-circle profile'/>
           <h5>{profile.username}</h5>
           </div>
           <input type="text" value={profile.username} name="username" className='form-control my-3' onChange={HandleOnChange}/>
           <input type="text" value={profile.profilePic} name="profilePic" className='form-control 'onChange={HandleOnChange}/>
           <button className="btn btn-primary my-3"onClick={handleUpdate}>
            update
           </button>

        </div>)
        :(<div>Loading...</div>)}
        <h5>Followers</h5>


        {followers.length>0 ? (
            followers.map(follower=>(
                <div key={follower.id}className="d-flex">
                    <img src={follower.profilePic} className="rounded-circle follower m-2"/>
                    {follower.username}
                    <button className="btn btn-primary ms-auto m-3" onClick={()=>{handleUnFollow(follower.id)}}>unFollow
                    </button>
                
                </div>
            ))
        )
        
        :(
        <div>Loading Followers</div>
        )}
    </div>
  )
}

export default Profile