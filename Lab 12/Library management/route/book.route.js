const express= require('express');
const app= express();
const BookRouter=express.Router();
const book=require('../models/book');

app.use(express.json());

BookRouter.get('/book',async(req,res)=>{
    try{
        const books=await book.find();
        res.json({message: 'book fetched successfully', allbook:books});
    }catch(err){
        res.send({err});
    }
});

BookRouter.get('/book/:id',async(req,res)=>{
    try{
        const books=await book.findById(req.params.id);
        res.json({message: 'book fetched successfully', allbook:books});
    }
    catch(err){
        res.send({err});
    }
});

BookRouter.post('/book/add',async(req,res)=>{
    try{
        const{BookName,Isc_code,AuthorName}= req.body;
        const books = await book.create({
            BookName,
            Isc_code,
            AuthorName
        });
        res.json({message: 'book added successfully', book:books});
    }
    catch(err){
        res.send({err});
    }   

});

BookRouter.put('.book/edit/:id',async(req,res)=>{
    try{
        const books= await book.findByIdAndUpdate(req.params.id,
        {
            $set:req.body
        },
        {
            new:true
        }
    )
    if (!book){
        return res.status(404).json({message: 'book not found'});
    }
    res.json({message: 'book updated successfully', allbookdent:books});
}catch(err){
    res.send({err});
}

});

BookRouter.delete('/book/delete/:id',async(req,res)=>{
    try{
        const books= await book.findByIdAndDelete(req.params.id);
        if (!book){
            return res.status(404).json({message: 'book not found'});
        }
        res.json({message: 'book deleted successfully', allbookdent:books});
    }catch(err){
        res.send({err});
    }       
});
module.exports= BookRouter;
