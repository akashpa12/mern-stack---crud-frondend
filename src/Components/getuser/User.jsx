import React, { useEffect, useState } from 'react'
import axios from 'axios'
import "./user.css"
import { Link } from 'react-router-dom'


const User = () => {
    const [users, setUsers] = useState([])
    const fetchData = () => {
        axios.get("http://localhost:8081/users").then(
            (response) => {
                setUsers(response.data.userData)
            }
        ).catch(
            (error) => {
                console.log(error.message)
                alert("error")
            }
        ).finally()
    }
    useEffect(() => { fetchData() }, [])


    const deleteUser = async (userId) => {
        await axios.delete(`http://localhost:8081/delete/user/${userId}`)
            .then((response) => {
                setUsers((prevUser) => prevUser.filter((users) => users._id !== userId))
                alert("User Delete Successfull!")
            }).catch((error) => {
                console.log(error.message)
            })

    }

    return (
        <div className='userTable'>
            <Link to="/adduser" type="button" className="btn btn-primary">Add user <i className="fa-solid fa-user-plus"></i></Link>


            {users.length === 0 ? (
                <div className='noData'>
                    <h3>No Data to display.</h3>
                    <p>Please add new user!</p>
                </div>
            ) : (
                <table className='table table-bordered'>
                    <thead>
                        <tr>
                            <th scope="col">S.no</th>
                            <th scope="col">Name</th>
                            <th scope="col">Email</th>
                            <th scope="col">Address</th>
                            <th scope="col">Actions</th>
                        </tr>
                    </thead>
                    <tbody>

                        {users.map((value, index) => (
                            <tr>
                                <td>{index + 1}</td>
                                <td>{value.name}</td>
                                <td>{value.email}</td>
                                <td>{value.address}</td>
                                <td className='actionButtons'>
                                    <Link to={`/update/` + value._id} type="button" className="btn btn-info">
                                        <i class="fa-solid fa-pen-to-square"></i>
                                    </Link>
                                    <button
                                        onClick={() => deleteUser(value._id)}
                                        type="button" className="btn btn-danger">
                                        <i class="fa-solid fa-trash"></i>
                                    </button>

                                </td>
                            </tr>

                        ))}
                    </tbody>


                </table>
            )}


        </div>
    )
}

export default User