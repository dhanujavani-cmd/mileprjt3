const express = require('express');//import express 
const taskRoutes = require('./routes/taskRoutes')
const connectDB=require('./config/db')

const app = express();//creates ab express application instance
app.use(express.json());//parses json from req body(incoming)

app.use("/api/tasks",taskRoutes)

let errMiddleware = (err, req, res, next)=>{
     let statusCode = err.statusCode||500;
     res.status(statusCode).json({
        success: false,
        message: err.message
    });
}

app.use(errMiddleware);

const startServer=async()=>{
    await connectDB();

    app.listen(3000, ()=>{
        console.log("Server started in port no 3000");
    });
};
startServer();