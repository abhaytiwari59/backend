import dotenv from "dotenv";

import  app  from "./app.js";
import { Mongoose } from "mongoose";
import { DB_NAME } from "./constants.js";
import connectDB from "./db/index.js";

dotenv.config({
    path: "./.env"
});


connectDB()
.then(()=>{
app.listen(process.env.PORT || 8000, ()=>{
    console.log(`server is running on port ${process.env.PORT || 8000}`);
})
})
.catch((err)=>{
    console.log("Error connecting to MongoDB:", err);
})


/*
import express from "express";
const app = express();
(async () => {
    try {
        await Mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`);
        app.on("error", (err) => {
            console.log(err);
            throw err;
        })
        app.listen(process.env.PORT, () => {
            console.log(`server is running on port ${process.env.PORT}`);
        })
    }
    catch (err) {
        console.log(err);
        throw err;
    }
})()
    */