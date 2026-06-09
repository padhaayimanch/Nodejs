import mongoose from "mongoose";


const dbConnect = async () =>{
    try{
        await mongoose.connect(process.env.MONGO_URL);
        console.log("mongodb connected");
    }catch(error){
        console.log("db connection error" , error.message);
    }
}

export default dbConnect;