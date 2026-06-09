import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
    email:{
        type:String,
        required:[true , 'please enter email'],
        unique:true,
        match: [
      /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/,
      'Please enter a valid email'
    ]
    },
    password:{
      type:String,
      required:true,
      minlength:10
    }
})

export default mongoose.model('User' , userSchema);