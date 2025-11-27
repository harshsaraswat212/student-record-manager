// Student Record Manager - In-Memory API using Express.js

// 1. Setup Express
const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse JSON request bodies
app.use(express.json());

// 2. In-Memory Data Store
let students = [
    { id: 1, name: "Amit", marks: 85 }
];

// Simple mechanism for generating unique IDs
let nextId = students.length > 0 ? students[students.length - 1].id + 1 : 1;

// --- ROUTES ---

// 1. GET /students - Return all students
app.get('/students', (req, res) => {
    console.log('GET /students request received.');
    // Return the entire array of students
    res.status(200).json(students);
});

// 2. POST /students - Add a new student
app.post('/students', (req, res) => {
    console.log('POST /students request received.');
    const { name, marks } = req.body;

    // Basic validation
    if (!name || typeof marks !== 'number') {
        return res.status(400).json({ error: "Invalid request body. 'name' (string) and 'marks' (number) are required." });
    }

    // Create the new student object
    const newStudent = {
        id: nextId++, // Assign the current ID and increment for the next student
        name: name,
        marks: marks
    };

    // Add the new student to the in-memory array
    students.push(newStudent);

    console.log(`Added new student: ${JSON.stringify(newStudent)}`);
    // Return the created student object with a 201 Created status
    res.status(201).json(newStudent);
});

// 3. GET /students/:id - Return student by ID
app.get('/students/:id', (req, res) => {
    console.log(`GET /students/${req.params.id} request received.`);
    // Get the ID from the URL parameters and convert it to a number
    const studentId = parseInt(req.params.id);

    // Find the student in the array
    const student = students.find(s => s.id === studentId);

    if (student) {
        // If found, return the student object
        res.status(200).json(student);
    } else {
        // If not found, return a 404 Not Found error
        res.status(404).json({ error: `Student with ID ${studentId} not found.` });
    }
});

// 4. Start the server
app.listen(port, () => {
    console.log(`\n======================================================`);
    console.log(`Student Record Manager running on http://localhost:${port}`);
    console.log(`\nAvailable Routes:`);
    console.log(`- GET /students (List all)`);
    console.log(`- POST /students (Add new student)`);
    console.log(`- GET /students/:id (Get student by ID)`);
    console.log(`======================================================\n`);
});