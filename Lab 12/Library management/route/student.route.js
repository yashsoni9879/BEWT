const express= require('express');
const app= express();
const studentRouter=express.Router();
const stu=require('../models/student');

app.use(express.json());

studentRouter.get('/stu',async(req,res)=>{
    try{
        const students=await stu.find();
        res.json({message: 'Students fetched successfully', allStudents:students});
    }catch(err){
        res.send({err});
    }
});

studentRouter.get('/stu/:id',async(req,res)=>{
    try{
        const students=await stu.findById(req.params.id);
        res.json({message: 'Student fetched successfully', allStudents:students});
    }
    catch(err){
        res.send({err});
    }
});

studentRouter.post('/stu/add',async(req,res)=>{
    try{
        const{Name,EnrollmentNo,Semester}= req.body;
        const students = await stu.create({
            Name,
            EnrollmentNo,
            Semester
        });
        res.json({message: 'Student added successfully', student:students});
    }
    catch(err){
        res.send({err});
    }   

});

studentRouter.put('.stu/edit/:id',async(req,res)=>{
    try{
        const students= await stu.findByIdAndUpdate(req.params.id,
        {
            $set:req.body
        },
        {
            new:true
        }
    )
    if (!students){
        return res.status(404).json({message: 'Student not found'});
    }
    res.json({message: 'Student updated successfully', allStudent:students});
}catch(err){
    res.send({err});
}

});

studentRouter.delete('/stu/delete/:id',async(req,res)=>{
    try{
        const students= await stu.findByIdAndDelete(req.params.id);
        if (!students){
            return res.status(404).json({message: 'Student not found'});
        }
        res.json({message: 'Student deleted successfully', allStudent:students});
    }catch(err){
        res.send({err});
    }       
});
module.exports= studentRouter;
