import React from 'react'
import axios from "axios"
import { useState } from 'react'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'


function Signup() {
    const navigate = useNavigate()
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const onNameChange = (e)=>setName(e.target.value)
    const onEmailChange = (e)=>setEmail(e.target.value)
    const onPasswordsChange = (e)=>setPassword(e.target.value)

    
    const onSignupSubmit = async(e)=>{
        e.preventDefault()
        try {
            const res = await axios.post("http://localhost:2212/userAuth/signup", {name, email, password})
            if(res.data.token){
                localStorage.setItem("token", res.data.token)
            }
            toast.success(res.data.message)
            navigate("/blog")
        } catch (error) {
            toast.error(error)
        }
    }
  return (
    <>
    <h1 className='text-white text-4xl text-center font-bold mt-10'>Signup</h1>
    <form onSubmit={onSignupSubmit} className='flex flex-col gap-5 items-center mt-10' >
        <input type="text" onChange={onNameChange} placeholder='Enter name' className='bg-white text-black w-130 h-10 rounded-2xl px-5 text-lg font-semibold' />
        <input type="email" onChange={onEmailChange} placeholder='Enter email' className='bg-white text-black w-130 h-10 rounded-2xl px-5 text-lg font-semibold' />
        <input type="password" onChange={onPasswordsChange} placeholder='Enter password' className='bg-white text-black w-130 h-10 rounded-2xl px-5 text-lg font-semibold' />
        <button type='submit' className='bg-gray-400 w-35 h-10 rounded-3xl font-semibold hover:font-bold hover:scale-105 transition-all duration-200 cursor-pointer'>
            Sign up
        </button>
    </form>
    </>
  )
} 
export default Signup