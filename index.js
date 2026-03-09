const express = require("express");
const app = express();

app.use(express.json());


app.use((req, res, next) => {
    console.log("Request URL:", req.url);
    next();
});


let students = [
    { id: 1, name: "Deepak", course: "BTech" },
    { id: 2, name: "Rahul", course: "BCA" }
];



app.get("/students", (req, res) => {
    res.json(students);
});


app.post("/students", (req, res) => {
    const student = req.body;
    students.push(student);
    res.json({
        message: "Student added successfully",
        students
    });
});



app.put("/students/:id", (req, res) => {

    const id = parseInt(req.params.id);
    const updatedData = req.body;

    students = students.map(student =>
        student.id === id ? { ...student, ...updatedData } : student
    );

    res.json({
        message: "Student updated",
        students
    });
});


// Delete student
app.delete("/students/:id", (req, res) => {

    const id = parseInt(req.params.id);

    students = students.filter(student => student.id !== id);

    res.json({
        message: "Student deleted",
        students
    });
});


app.listen(3000, () => {
    console.log("Server running on port 3000");
});