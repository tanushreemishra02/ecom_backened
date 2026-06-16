let users=require('../models/user_model');
let mail= require ('../utils/gmail');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
const dotenv=require('dotenv').config();

exports.register=async (req,res)=>{
  try{
   const {username,password,email,role}=req.body
     //1)check field
     if(!username || !password || !email|| !role)
      return res.json({"msg":"missing field"})
     //2)user exist or not
    let checkuser=  await users.findOne({username})
    if(checkuser) 
      return res.json({"msg":"user already exist"})
    let checkemail=  await users.findOne({email})
    if(checkemail) 
       return res.json({"msg":"email already exist"})
    //3)store user data in db
    //hash password salting to increase security
    let hashedpassword = await bcrypt.hash(password,10)
     await users.create({username, password:hashedpassword, email, role})
    //generate a token and send it to client 
    let payload={username:username}
    let token=await jwt.sign(payload,process.env.SECRETKEY,{expiresIn:'1hr'})
     res.json({"msg":"registered succesfully",token})

     mail(email,username);
  }
  catch(error){
    res.json({"msg":error.message})
  }
};

exports.login=async (req,res)=>{
    try{
      const{username,password}=req.body
      //check field
     if(!username || !password )
      return res.json({"msg":"missing field"})
     //fetch data
    let userdetail= await users.findOne({username})
      if (!userdetail) return res.json({"msg":"invalid credential"})
    let pwd= await bcrypt.compare(password,userdetail.password)
         if(!pwd)  return res.json({"msg":"invalid credential"})
    //verify token 
    let token=req.headers.authorization.split(' ')[1]
     let isverified=await jwt.verify(token,process.env.SECRETKEY)
     if(!isverified) return res.json({"msg":"token is invalid"})
      
     res.json({"msg":"loggin successfully!!"})
    }
    catch(error){
      res.json({"msg":error.message} )
    }
};
  