import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
    name: { 
        type: String, 
        required: true  // This prevents saving a student without a name
    },
    age: { 
        type: Number 
    },
    grade: { 
        type: String    // Added this to match our POST route
    }
});

const Student = mongoose.model('Student', studentSchema);

export default Student;