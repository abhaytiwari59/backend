import dotenv from "dotenv";


import { Mongoose } from "mongoose";
import { DB_NAME } from "./constants.js";
import connectDB from "./db/index.js";

dotenv.config({
    path: "./.env"
});


connectDB()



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