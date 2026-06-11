//import node mailer
const nodemailer=require('nodemailer')
const dotenv=require('dotenv').config();
//create a transport

 async function mail(email,username){
  const transporter=nodemailer.createTransport({
    service:"gmail",
    auth:{
        user:process.env.GMAILUSER,
        pass:process.env.GMAILPASS
     }
   })
  const message = {
  from: process.env.GMAILUSER,
  to: email,
  subject: "ACCOUNT CREATION",
  text: `Hey, ${username} your account has been created successfully!!`,
  html: `<b>Hey, ${username}, your account has been created successfully!!</b>`
};
  await transporter.sendMail(message)
  console.log("email sent")
}
module.exports=mail;