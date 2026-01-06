const mongoose= require('mongoose');
const BookSchema= new mongoose.Schema({
    BookName:{
        type:String,
        required:true
    },
    Isc_code:{
        type:Number,
        required:true
    },
    AuthorName:{
        type:String,
        required:true
    }
})

module.exports= mongoose.model('Book',BookSchema)