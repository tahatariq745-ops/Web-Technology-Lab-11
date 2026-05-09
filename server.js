const express = require('express');
const mongoose = require('mongoose');

const app = express();

app.use(express.json());

// ── STEP 1: Connect to MongoDB ──────────────────────────
// "schoolDB" is the name of the database created in Compass

mongoose.connect('mongodb://localhost:27017/schoolDB')

.then(function() {
    console.log('Connected to MongoDB successfully!');
})

.catch(function(error) {
    console.log('Connection failed:', error);
});

// ── STEP 2: Define a Schema (blueprint for our data) ────

const studentSchema = new mongoose.Schema({
    name: String,          // name must be text
    rollNumber: String,
    semester: Number,      // semester must be a number
    marks: Number,
    isActive: Boolean      // true or false
});

// ── STEP 3: Create a Model from the Schema ──────────────
// "Student" will map to the "students" collection in MongoDB

const Student = mongoose.model('Student', studentSchema);

// ─────────────────────────────────────────────────────────
// CREATE: POST /students
// This runs when someone submits a form to add a student
// ─────────────────────────────────────────────────────────

app.post('/students', async function (req, res) {
    try {
        // req.body contains the data sent from the form/client
        const newStudent = new Student({
            name: req.body.name,
            rollNumber: req.body.rollNumber,
            semester: req.body.semester,
            marks: req.body.marks
        });

        // .save() saves it to MongoDB
        await newStudent.save();

        // Send a success response
        res.json({
            message: 'Student saved!',
            student: newStudent
        });

    } catch (error) {
        res.json({
            message: 'Error saving student',
            error: error.message
        });
    }
});


// ─────────────────────────────────────────────────────────
// READ: GET /students
// Returns all students from the database
// ─────────────────────────────────────────────────────────

app.get('/students', async function(req, res) {

    try {

        // .find() with no arguments gets ALL documents
        const allStudents = await Student.find();

        // Send the array of students as JSON
        res.json(allStudents);

    } catch (error) {

        res.json({
            message: 'Error fetching students',
            error: error.message
        });

    }

});


// ─────────────────────────────────────────────────────────
// READ: GET /students/:id
// Returns ONE student by their ID
// ─────────────────────────────────────────────────────────

app.get('/students/:id', async function(req, res) {

    try {

        // req.params.id gets the :id from the URL
        const student = await Student.findById(req.params.id);

        if (!student) {

            return res.json({
                message: 'Student not found'
            });

        }

        res.json(student);

    } catch (error) {

        res.json({
            message: 'Error',
            error: error.message
        });

    }

});
// ── STEP 4: Test Route ──────────────────────────────────

app.get('/', function(req, res) {
    res.send('Server is connected to MongoDB!');
});

// ── STEP 5: Start the Server ────────────────────────────

app.listen(3000, function() {
    console.log('Server running at http://localhost:3000');
});