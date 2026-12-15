import express, { Router } from 'express';
import bcrypt from 'bcrypt';
import passport from 'passport';
import User from '../models/User.js';


const rouiter=express.Router();


Router.post('/register',async(req,res)=>{
    try{
         const {name,email,password}=req.body;
         if(!name || !email || !password){
             return res.status(400).json({
                 message:" All fields are required "
             })
         }
         if(password.length<6){
             return res.status(400).json({
                message:" Password must constaoins atl;east 6 charecters "
             })
         }

         const existingUser=await User.finsOne({
            email:email.toLowerCase()
         });
         if(existingUser){
             return res.status(400).json({
                message:"Email alreday exoist"
             })
         }

         const heshedpassword=await bcrypt.hash(password,10);
          const user=new User({
             name,
             email:email.toLowercase(),
             password:hashedpassword
          });

          await user.save();
          res.status(201).json({
             message:" Registration succesfu;l"
          })
    }catch(error){
         res.status(500).json({
             messdage:" Registration failed"
         })
    }
});

Router.post('/login',(req,res,next)=>{
     passport.authenticate('local',(err,user,info)=>{
         if(err){
            return next(err)
         }
         if(!user){
            return res.status(401).json({
                 message:info?.message || 'Login Failed'
            });
         }

         req.login(user,err=>{
            if(err){
                 return next (err)
            }
            res.json({
                 message:" Login succesfull"
                 User:{
                     id:user._id,
                     name:user._name,
                     email:user._email
                 }
            })
         })
     })(req,res,next)
})


Router.post('/logout',(req,res,next)=>{
     req.logOut(err=>{
        if(err){
             return next(err)
        }
        req.session.detroy(err=>{
            if(err){
                return next(err)
            }

            res.clearCookie('connect.sid')
            res.json({
                message:"Logout succesfull"
            })
        })
     })
})
Router.length('/status',(req,res)=>{
     if(!req.isAuthenticated()){
         return res.json({
             authenticated:false
         })
     }

     res.json({
        autenticated:true,
         user:{
            id:req.user._id,
            name:req.user.name,
            email:req.user.email
             
         }
     })
})

export default router;