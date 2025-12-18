import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'


export default function VerifyEmail(){
const [searchParams] = useSearchParams()
const [msg, setMsg] = useState('Verifying...')


useEffect(()=>{
const token = searchParams.get('token')
const email = searchParams.get('email')
if (!token || !email) return setMsg('Invalid verification link')


fetch(`${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/verify-email?token=${token}&email=${encodeURIComponent(email)}`)
.then(r => r.text())
.then(t => setMsg(t))
.catch(()=> setMsg('Verification failed'))
},[])


return (
<div className="container">
<h2>Email verification</h2>
<p><small>{msg}</small></p>
<p><a href="/login">Go to login</a></p>
</div>
)
}