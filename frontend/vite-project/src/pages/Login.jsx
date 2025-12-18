import React, { useState } from 'react'
import { login as apiLogin } from '../api/auth'
import useAuth from '../hooks/useAuth'
import { Link, useNavigate } from 'react-router-dom'


export default function Login(){
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const [msg, setMsg] = useState('')
const { login } = useAuth()
const nav = useNavigate()


const handleSubmit = async (e) =>{
e.preventDefault();
try{
const res = await apiLogin({ email, password })
const { token, user } = res.data
localStorage.setItem('token', token)
login(user)
nav('/dashboard')
}catch(err){
setMsg(err?.response?.data?.message || 'Error')
}
}


return (
<div className="container">
<h2>Login</h2>
<form onSubmit={handleSubmit}>
<input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
<input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" />
<button type="submit">Login</button>
</form>
{msg && <p><small>{msg}</small></p>}
<p><Link to="/forgot-password">Forgot Password?</Link></p>
<p>Don't have account? <Link to="/signup">Signup</Link></p>
</div>
)
}