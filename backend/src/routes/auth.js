const express=require('express');
const bcrypt=require('bcrypt');
const pool=require('../config/db');

const router=express.Router();
router.post('/register',async(req,res)=>{
    try{
        const {name,email,password}=req.body ;
        //check name,email,password
        if(!name ||!email||!password ){
            return res.status(400).json({message:'Name,email and password are required'}) ;
        }
        //check password length
        if(password.length <6){
            return res.status(400).json({message:"password shouldn't be less than 6 characters"});
        }
        //check duplicate email
        const [rows]= await pool.query('select id from users Where email=?',[email]);
        if(rows.length>0){
            return res.status(409).json({message:'email already exists'});
        }
        //password hash
       const passwordhash=await bcrypt.hash(password,10);
      
       //insert 
      const [result]= await pool.query('Insert into users (name,email,password_hash ) values(? ,?,?)',[name,email,passwordhash]);
      //response
      res.status(201).json({id:result.insertId ,name,email})
    }
    catch(err){
      res.status(500).json({message:'Server error'});   
    }
 }
)
 module.exports=router ;