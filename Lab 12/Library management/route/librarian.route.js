const express= require('express');
const app= express();
const LibrarianRouter=express.Router();
const libs=require('../models/librarian');

app.use(express.json());

LibrarianRouter.get('/libs',async(req,res)=>{
    try{
        const lib=await libs.find();
        res.json({message: 'lib fetched successfully', alllib:lib});
    }catch(err){
        res.send({err});
    }
});

LibrarianRouter.get('/libs/:id',async(req,res)=>{
    try{
        const lib=await libs.findById(req.params.id);
        res.json({message: 'lib fetched successfully', alllib:lib});
    }
    catch(err){
        res.send({err});
    }
});

LibrarianRouter.post('/libs/add',async(req,res)=>{
    try{
        const{LibName,Email,Password}= req.body;
        const lib = await libs.create({
            LibName,
            Email,
            Password
        });
        res.json({message: 'lib added successfully', lib:libs});
    }
    catch(err){
        res.send({err});
    }   

});

LibrarianRouter.put('.libs/edit/:id',async(req,res)=>{
    try{
        const lib= await libs.findByIdAndUpdate(req.params.id,
        {
            $set:req.body
        },
        {
            new:true
        }
    )
    if (!lib){
        return res.status(404).json({message: 'lib not found'});
    }
    res.json({message: 'lib updated successfully', alllibs:lib});
}catch(err){
    res.send({err});
}

});

LibrarianRouter.delete('/libs/delete/:id',async(req,res)=>{
    try{
        const lib= await libs.findByIdAndDelete(req.params.id);
        if (!lib){
            return res.status(404).json({message: 'libsdent not found'});
        }
        res.json({message: 'libsdent deleted successfully', alllibsdent:lib});
    }catch(err){
        res.send({err});
    }       
});
module.exports= LibrarianRouter;
