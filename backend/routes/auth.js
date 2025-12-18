import express from 'express'
import fs from 'fs-extra'
import path from 'path'
import {sendEmail} from '../utils/email.js'
import { create } from 'domain'

const router = express.Router()
const DB = path.join(  process.cwd(), 'data', 'users.json')

async function readUsers(){
      try{
        const data = await fs.readFile(DB,'utf8')
        return JSON.parse(data || '[]')

    }
    catch(error){
        await fs.writeFile(DB,'[]')
        return []
    }
}
async function writeUsers(users){
    await fs.writeFile(DB,JSON.stringify(users,null,2))
}

function findByEmail(users,email){
    return users.find(user => user.email.toLowerCase() === email.toLowerCase())
}
//signup
router.post('/signup',async (req,res)=>{
    try{
        const {name,email,password} =req.body
        if(!email || !password)
         return res.status(400).json({message:'Email and password are required'})
         const users = await readUsers()
         if(findByEmail(users,email)){
            return res.status(409).json({message:'User with this email already exists'})
         }
            const hashed = await bcrypt.hash(password,10)
            const verificationToken = crypto.randomBytes(32).toString('hex')
            const id = users.length ? users[users.length -1].id +1 :1
            const user ={
                id,
                name: name || '',
                email,
                password:hashed,
                isVerified:false,
                verificationToken,
                resetToken:null,
                createdAt: new Date().toISOString()
            }
            users.push(user)
            await writeUsers(users)
            const url = `${process.env.CLIENT_URL}/verify-email?token=${verificationToken}&email=${email}`
            const emailResult = await sendEmail({
                to:email,  
                subject:'Verify your email',
                html:<p>Please verify your email by clicking the link below:<a href="${url}">Verify Email</a></p>
            })
             const response = {message:'User registered successfully. Please check your email to verify your account.'}
                if(emailResult?.mock)
                response.link = url
                return res.status(201).json(response)
    }
    catch(error){
                console.error('Error during signup:',error)
                return res.status(500).json({message:'Internal server error'})
                    
    }
})

// verify email
router.get('/verify-email',async (req,res)=>{
    try{
        const {token,email} = req.query
        if(!token || !email)
        return res.status(400).json({message:'Token and email are required'})
        const users = await readUsers()
        const user = findByEmail(users,email)
        if(!user)
        return res.status(404).json({message:'User not found'})
        if(user.verificationToken !== token)
        return res.status(400).json({message:'Invalid verification token'})
        user.isVerified = true
        user.verificationToken = null
        await writeUsers(users)
        return res.status(200).json({message:'Email verified successfully'})
    }
    catch(error){
                console.error('Error during email verification:',error)
                return res.status(500).json({message:'Internal server error'})
    }
})
// email login
router.post('/login',async (req,res)=>{
    try{
        const {email,password} = req.body
        const users =await readUsers()
        const user = findByEmail(users,email)
        if(!user)
        return res.status(404).json({message:'User not found'})
        const match = await bcrypt.compare(password,user.password)
        if(!match)
        return res.status(401).json({message:'Invalid password'})   
        if(!user.isVerified)
        return res.status(403).json({message:'Email not verified'})
         const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '1h' })
         return res.status(200).json({token, user:{id:user.id,name:user.name,email:user.email}})
}
catch(error){ 
        console.error('Error during login:',error)  
        return res.status(500).json({message:'Internal server error'})
}  })
  // password forget
router.post('/forgot-password',async (req,res)=>{
    try{
        const {email} = req.body
        const users = await readUsers()
        const user = findByEmail(users,email)
        if(!user)
        return res.status(404).json({message:'User not found'})
        const resetToken = crypto.randomBytes(32).toString('hex')
        user.resetToken = resetToken
        await writeUsers(users)
        const url = `${process.env.CLIENT_URL}/reset-password?token=${resetToken}&email=${email}`
        const emailResult = await sendEmail({
            to:email,
            subject:'Reset your password',
            html:`<p>Please reset your password by clicking the link below:</p><a href="${url}">Reset Password</a>`
        })
        const response = {message:'Password reset email sent. Please check your email.'}
        if(emailResult?.mock)
        response.link = url
        return res.status(200).json(response)
    }   catch(error){
        console.error('Error during forgot password:',error)
        return res.status(500).json({message:'Internal server error'})
    }})
    // password reset
router.post('/reset-password',async (req,res)=>{
    try{
        const {email,token,newPassword} = req.body
        if(!email || !token || !newPassword)
        return res.status(400).json({message:'Email, token and new password are required'})
        const users = await readUsers()
        const user = findByEmail(users,email)   
        if(!user)
        return res.status(404).json({message:'User not found'})
        if(user.resetToken !== token)
        return res.status(400).json({message:'Invalid reset token'})    
        user.password = await bcrypt.hash(newPassword,10)
        user.resetToken = null
        await writeUsers(users)
        return res.status(200).json({message:'Password reset successfully'})
    }  catch(error){    
        console.error('Error during password reset:',error)
        return res.status(500).json({message:'Internal server error'})
    }
})
export default router