import User from '../models/auth.js'
import hashPassword from '../utils/hashPassword.js'
import comparePassword from '../utils/comparePassword.js';

export const createUser = async (req , res) =>{
    try{
       const { email , password} = req.body;
       const exist = await User.findOne({email});
       if(exist){
        res.status(400).json({message:'email already registered'})
       }
       const hashedPassword = await hashPassword(password);
       const userData = {email , password:hashedPassword};
       const user = await User.create(userData);
       return res.status(200).json({message:'user created succcessfully' , user});
    } catch(error){
        console.log(error);
        res.status(400).json({message:'server error' , error});
    }
} 

export const Login = async (req , res) =>{
    try{
        const {email , password} = req.body;
        const user = await User.findOne({email});
        if(!user){
          return res.status(400).json({message:'invalid email'});
        }
        const compare = await comparePassword(password , user.password);
        if(!compare){
            return res.status(400).json({message:'invalid credentials'})
        }
        res.status(200).json({message:'logged in' , user:{
            email:user.email , password:user.password
        }})
    }
    catch(error){
        res.status(400).json({message:'server error'} , error);
    }
}