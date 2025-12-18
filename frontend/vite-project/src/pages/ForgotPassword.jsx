import React, { useState } from 'react'
import { forgotPassword } from '../api/auth'


export default function ForgotPassword(){
const [email, setEmail] = useState('')
const [msg, setMsg] = useState('')


const handle = async (e) =>{
e.preventDefault()
try{
const res = await forgotPassword({ email })
setMsg(res.data.message)
if (res.data.link) setMsg((p)=> p + `
Reset link (dev): ${res.data.link}`)
}catch(err){
setMsg('Error')
}
}


return (
<div className="container">
<h2>Forgot Password</h2>
<form onSubmit={handle}>
<input value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email" />
<button type="submit">Send reset link</button>
</form>
{msg && <p><small style={{whiteSpace:'pre-wrap'}}>{msg}</small></p>}
</div>
)
}
