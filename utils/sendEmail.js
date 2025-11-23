import nodeMailer from 'nodemailer'

export async function sendEmail(options){
    const transporter = nodeMailer.createTransport({
        host:process.env.EMAIL_HOST ,
        port:process.env.EMAIL_PORT,
        secure:true,
        auth:{
            user:process.env.EMAIL_USER,
            pass:process.env.EMAIL_PASSWORD
        }

    })

    const emailOptions = {
        from:"alissa-e-commerce<malleknabil182@gmail.com>",
        to:options.email,
        subject:options.subject,
        text:options.message

    }

    await transporter.sendMail(emailOptions)
}