import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import connectDB from './connection.js';
import Student from './student.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 5000;

// Connect to Database
connectDB();

// Middleware
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));

// 1. Serve the HTML Form (Home Page)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// 2. View All Students Page (Updated with Delete/Edit Buttons)
app.get('/view-students', async (req, res) => {
    try {
        const students = await Student.find();
        
        let tableRows = students.map(s => `
            <tr>
                <td style="padding: 10px; border: 1px solid #ddd;">${s.name}</td>
                <td style="padding: 10px; border: 1px solid #ddd;">${s.age || 'N/A'}</td>
                <td style="padding: 10px; border: 1px solid #ddd;">${s.grade || 'N/A'}</td>
                <td style="padding: 10px; border: 1px solid #ddd; text-align: center;">
                    <a href="/edit-student/${s._id}" style="color: orange; margin-right: 10px; text-decoration: none; font-weight: bold;">Edit</a>
                    <a href="/delete-student/${s._id}" style="color: red; text-decoration: none; font-weight: bold;" onclick="return confirm('Delete this student?')">Delete</a>
                </td>
            </tr>
        `).join('');

        res.send(`
            <div style="font-family: sans-serif; padding: 40px; max-width: 900px; margin: auto;">
                <h2 style="color: #333;">🎓 Registered Students</h2>
                <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
                    <thead>
                        <tr style="background-color: #007bff; color: white; text-align: left;">
                            <th style="padding: 12px;">Name</th>
                            <th style="padding: 12px;">Age</th>
                            <th style="padding: 12px;">Grade</th>
                            <th style="padding: 12px; text-align: center;">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${tableRows}
                    </tbody>
                </table>
                <br>
                <div style="margin-top: 20px;">
                    <a href="/" style="text-decoration: none; color: white; background: #28a745; padding: 10px 20px; border-radius: 5px;">+ Add New Student</a>
                </div>
            </div>
        `);
    } catch (error) {
        res.status(500).send("Error fetching students: " + error.message);
    }
});

// 3. Handle the Form Submission (Create)
app.post('/add-student', async (req, res) => {
    try {
        const { name, age, grade } = req.body;
        const newStudent = new Student({ name, age, grade });
        await newStudent.save();
        res.redirect('/view-students'); // Redirect back to list
    } catch (error) {
        res.status(500).send("Error saving student: " + error.message);
    }
});

// 4. DELETE Student
app.get('/delete-student/:id', async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.redirect('/view-students');
    } catch (error) {
        res.status(500).send("Error deleting student.");
    }
});

// 5. Show EDIT Form
app.get('/edit-student/:id', async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        res.send(`
            <div style="font-family: sans-serif; padding: 40px; max-width: 500px; margin: auto; border: 1px solid #ddd; border-radius: 10px;">
                <h2>✏️ Edit Student</h2>
                <form action="/update-student/${student._id}" method="POST">
                    <label>Name:</label><br>
                    <input type="text" name="name" value="${student.name}" required style="width: 100%; padding: 8px; margin: 10px 0;"><br>
                    <label>Age:</label><br>
                    <input type="number" name="age" value="${student.age}" style="width: 100%; padding: 8px; margin: 10px 0;"><br>
                    <label>Grade:</label><br>
                    <input type="text" name="grade" value="${student.grade}" style="width: 100%; padding: 8px; margin: 10px 0;"><br>
                    <button type="submit" style="background: #007bff; color: white; padding: 10px 20px; border: none; border-radius: 5px; cursor: pointer;">Update Student</button>
                    <a href="/view-students" style="margin-left: 10px;">Cancel</a>
                </form>
            </div>
        `);
    } catch (error) {
        res.status(404).send("Student not found.");
    }
});

// 6. Handle UPDATE (POST used because HTML forms don't support PUT)
app.post('/update-student/:id', async (req, res) => {
    try {
        const { name, age, grade } = req.body;
        await Student.findByIdAndUpdate(req.params.id, { name, age, grade });
        res.redirect('/view-students');
    } catch (error) {
        res.status(500).send("Error updating student.");
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Server sprinting on http://localhost:${PORT}`);
});