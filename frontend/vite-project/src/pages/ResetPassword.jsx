import React, { useState, useEffect } from 'react'
import { resetPassword } from '../api/auth'
import { useSearchParams, useNavigate } from 'react-router-dom'


export default function ResetPassword(){
const [searchParams] = useSearchParams()
const [password, setPassword] = useState('')
const [msg, setMsg] = useState('')
const nav = useNavigate()


const token = searchParams.get('token')
const email = searchParams.get('email')


const handle = async (e) =>{
e.preventDefault()
try{
const res = await resetPassword({ email, token, password })
setMsg(res.data.message)
if (res.data.message) setTimeout(()=>nav('/login'), 1500)
}catch(err){
setMsg(err?.response?.data?.message || 'Error')
}
}


useEffect(()=>{
if (!token || !email) setMsg('Invalid reset link')
},[])


return (
<div className="container">
<h2>Reset Password</h2>
<form onSubmit={handle}>
<input value={password} onChange={e=>setPassword(e.target.value)} placeholder="New password" type="password" />
<button type="submit">Reset</button>
</form>
{msg && <p><small>{msg}</small></p>}
</div>
)
}