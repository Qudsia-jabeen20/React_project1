import nodemailer from 'nodemailer'

export async function sendEmail({ to, subject, htmlContent }) {
    if(!process.env.EMAIL_HOST){

        return{mock:true, to, subject, html}
    }
    const transporter = nodemailer.createTransporter({
        host: process.env.EMAIL_HOST,
        port:Number(process.env.EMAIl_PORT || 587),
        secure: false,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    }) 
     const info =await transporter.sendEmail({
        from :process.env.EMAIL_USER,
        to,
        subject,
        html
     })
     return info
    }