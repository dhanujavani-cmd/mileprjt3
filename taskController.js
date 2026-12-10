const Task=require("../models/taskmodels");
const connectDB=require('../config/db')

let getTasks = async(req, res)=>{
   let priority = req.query.priority
   let status = req.query.status
   let search = req.query.search
   let sort = req.query.sort
    let tasklist=[];
    if(priority){
        tasklist=await Task.find({"priority":{"$regex":priority,"$options":"i"}});
    }else if(status){
        tasklist=await Task.find({"status":{"$regex":status,"$options":"i"}});
    }else if(search){
        tasklist=await Task.find({"title":{"$regex":search,"$options":"i"}});
    }else if(sort){
        tasklist=(await Task.find()).sort({"dueDate":-1});
    }else
    tasklist=await Task.find();
   res.json(tasklist);
}

let getTaskById = async(req, res,next)=>{
   let id = req.params.id;
   const task=await Task.findById(id);
   if (!task){
    const error=new Error("Task not found");
    error.statusCode=404;
    next(error);
   }
   res.status(200).json({
    success:true,
    data:task
   });
   res.json(task);
}

let createTask = async(req, res,next)=>{
  try{
    await connectDB();
    const task=await Task.create(req.body);

    res.status(201).json({
        message:"Task created successfully",
        data:task
    });
  }catch (error) {
    let err=new Error(error.message);
    err.statusCode=400;
    next(err);
  }
} 

let updateTask=async(req,res,next)=>{
    let id = req.params.id;
    try{
   const task=await Task.findByIdAndUpdate(id,{"$set":{"title":req.body.title,
                                                       "description":req.body.description,
                                                       "status":req.body.status,
                                                       "priority":req.body.priority,
                                                       "dueDate":req.body.dueDate
                                                         }},
                                                {new:true,runValidators:true});
   if (!task){
    const error=new Error("Task not found");
    error.statusCode=404;
    next(error);
   }
     res.status(200).json({
        message:"Task updated successfully",
        data:task
    });
}catch (err) {
    let error=new Error(err.message);
    error.statusCode=400;
    next(error);
  }
}
let deleteTask=async(req,res,next)=>{
    let id = req.params.id;
   
   const task=await Task.findByIdAndDelete(id)
   if (!task){
    const error=new Error("Task not found");
    error.statusCode=404;
    next(error);
   }
     res.status(200).json({
        message:"Task delete  successfully",
        data:task
    });
  }
module.exports={getTasks,getTaskById,createTask,updateTask,deleteTask};