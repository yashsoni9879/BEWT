const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    Name: {
        type: String,
        required: true
    },
    EnrollmentNo: {
        type: Number,
        required: true, 
    },
    Semester: {
        type: Number,
        required: true
    }
});

module.exports = mongoose.model('Student', userSchema);
