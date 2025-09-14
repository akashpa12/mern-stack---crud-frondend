import React, { useEffect, useState } from 'react'
import './updateuser.css'
import { Link,useNavigate, useParams} from 'react-router-dom'
import axios from 'axios'

const UpdateUser = () => {
    const [user,setUser] = useState(
       
        {
            "name":"",
            "email":"",
            "address":""
        }
    )
     const navigate = useNavigate();
     const {id} = useParams();
    const inputHANDLER = (event)=>{
        setUser({...user,[event.target.name]:event.target.value})
        
    }

    useEffect (()=>{
        axios.get(`http://localhost:8081/search/user/${id}`).then((response)=>{
            setUser(response.data)
        }).catch((error)=>{
            console.log(error.message)
        })
    },[id])
    const readValue=(e)=>{
        e.preventDefault();
        axios.put(`http://localhost:8081/update/user/${id}`,user).then(
            (response)=>{
                console.log(response.data)
               alert("User Updated Successfully!")
               navigate("/");
            }
        ).catch((error)=>{
            console.error(error.message)
            alert("Error adding user!")
        })
    }
    return (
        <div className='addUser'>
            <Link to="/" type="button" class="btn btn-secondary"><i class="fa-solid fa-backward"></i> Back</Link>
            <h1>update User</h1>
            <form className='addUserForm'>
                <div className='inputGroup'>
                    <label htmlFor="name">Name</label>
                    <input type="text"
                        id='name'
                        value={user.name}
                        onChange={inputHANDLER}
                        name='name'
                        autoComplete='off'
                        placeholder='Enter your name' />
                </div>
                 <div className='inputGroup'>
                    <label htmlFor="email">Email</label>
                    <input type="text"
                        id='email'
                        value={user.email}
                         onChange={inputHANDLER}
                        name='email'
                        autoComplete='off'
                        placeholder='Enter your Email' />
                </div>
                 <div className='inputGroup'>
                    <label htmlFor="address">Address</label>
                    <input type="text"
                        id='address'
                        value={user.address}
                         onChange={inputHANDLER}
                        name='address'
                        autoComplete='off'
                        placeholder='Enter your Address' />
                </div>
                <div className='inputGroup' >
                    <button type="submit" onClick={readValue} class="btn btn-primary">Submit</button>
                </div>
            </form>
        </div>
    )
}

export default UpdateUser