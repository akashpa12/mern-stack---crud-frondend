import React, { useState } from 'react'
import './adduser.css'
import { Link,useNavigate} from 'react-router-dom'
import axios from 'axios'

const Adduser = () => {
    const [user,setUser] = useState(
       
        {
            "name":"",
            "email":"",
            "address":""
        }
    )
     const navigate = useNavigate();
    const inputHANDLER = (event)=>{
        setUser({...user,[event.target.name]:event.target.value})
        
    }
    const readValue=(e)=>{
        e.preventDefault();
        axios.post("http://localhost:8081/user",user).then(
            (response)=>{
                console.log(response.data)
               alert("User add Successfully!")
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
            <h1>Add New User</h1>
            <form className='addUserForm'>
                <div className='inputGroup'>
                    <label htmlFor="name">Name</label>
                    <input type="text"
                        id='name'
                        onChange={inputHANDLER}
                        name='name'
                        autoComplete='off'
                        placeholder='Enter your name' />
                </div>
                 <div className='inputGroup'>
                    <label htmlFor="email">Email</label>
                    <input type="text"
                        id='email'
                         onChange={inputHANDLER}
                        name='email'
                        autoComplete='off'
                        placeholder='Enter your Email' />
                </div>
                 <div className='inputGroup'>
                    <label htmlFor="address">Address</label>
                    <input type="text"
                        id='address'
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

export default Adduser