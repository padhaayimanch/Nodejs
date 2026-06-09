import express from "express"
import dotenv from "dotenv"
import dbConnect from "./config/db.js"
import dns from 'dns';
import authRoutes from './routes/authRoutes.js'

dns.setServers(['1.1.1.1', '8.8.8.8']);

dotenv.config();

const app = express();
app.use(express.json());

app.use('/auth' , authRoutes);

dbConnect();

app.listen(process.env.PORT , ()=>{
    console.log(`server is running on ${process.env.PORT}`)
})