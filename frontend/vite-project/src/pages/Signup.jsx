import React, { useState } from 'react'
import { signup } from '../api/auth'
import { Link } from 'react-router-dom'


export default function Signup(){
const [name, setName] = useState('')
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const [msg, setMsg] = useState('')


const handleSubmit = async (e) => {
e.preventDefault();
try{
const res = await signup({ name, email, password })
setMsg(res.data.message || 'Signed up. Check email')
if (res.data.link) setMsg((p)=> p + `
Verification link (dev): ${res.data.link}`)
}catch(err){
setMsg(err?.response?.data?.message || 'Error')
}
}


return (
<div className="container">
<h2>Signup</h2>
<form onSubmit={handleSubmit}>
<input value={name} onChange={e=>setName(e.target.value)} placeholder="Name" />
<input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
<input value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password" type="password" />
<button type="submit">Signup</button>
</form>
{msg && <p><small style={{whiteSpace:'pre-wrap'}}>{msg}</small></p>}
<p>Already have an account? <Link to="/login">Login</Link></p>
</div>
)
}