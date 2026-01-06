const express= require('express');
const mongoose= require('mongoose');
const app= express();

mongoose.connect('mongodb+srv://Yash:Yash%40123@backend.0snhzrj.mongodb.net/backend').then(()=>{
    console.log('Connected to MongoDB');
}).catch((err)=>{
    console.log('Error connecting to MongoDB',err);
});


app.use(express.json());

app.use('/stu',require('./route/student.route.js'))
app.use('/libs',require('./route/librarian.route.js'))
app.use('/book',require('./route/book.route.js'))

app.listen(3000,()=>{
    console.log('Server is running on port 3000');
});
