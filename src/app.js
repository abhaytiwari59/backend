import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
const app = express();
app.use(cors({
    origin:process.env.CorS_ORIGIN,
    credentials:true

}));

app.use(express.json({limit: "50mb"}));
app.use(express.urlencoded({ extended: true, limit: "50mb" }));
app.use(express.static("public"));
app.use(cookieParser());

// route i mport

import userRouter from './routes/user.routes.js'

// routes declaration

app.use("/api/v1/users", userRouter)

//! http://localhost:8000/users/login

export default app;