import React from 'react'
import useAuth from '../hooks/useAuth'


export default function Dashboard(){
const { user, logout } = useAuth()


return (
<div className="container">
<h2>Dashboard</h2>
<p>Welcome, {user?.name || user?.email}</p>
<button onClick={logout}>Logout</button>
</div>
)
}