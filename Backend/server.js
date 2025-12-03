import express from 'express';
import mysql from 'mysql2';
import env from 'dotenv';
import cors from 'cors';

env.config();
const app = express();

app.use(cors());
app.use(express.json());


const port = process.env.PORT || 5000;
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "MYSQL123!",
    database: "Fruits"
});

db.connect(err => {
    if (err) console.log("MySQL Connection Error:", err);
    else console.log("Connected to MySQL Database Fruits");
});

app.get('/', (req, res) => {
    res.status(200).json({ message: "API Running" });
});

app.get('/fruits', (req, res) => {
    db.query('SELECT * FROM Fruits_info', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json(results);
    });
});

app.post('/create', (req, res) => {
    const { name, img, price } = req.body;
    let errors = {};
    if (!name || name.trim() === "") errors.name = "Name is required";
    if (!img || img.trim() === "") errors.img = "Image URL is required";
    if (price === undefined || price === null || price === "") errors.price = "Price is required";
    if (Object.keys(errors).length > 0) return res.status(400).json({ errors });

    const q = "INSERT INTO Fruits_info (name, img, price) VALUES (?, ?, ?)";
    db.query(q, [name, img, price], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ message: "Fruit added successfully", id: result.insertId });
    });
});

app.put('/update/:id', (req, res) => {
    const { id } = req.params;
    const { name, img, price } = req.body;
    let errors = {};
    if (!name || name.trim() === "") errors.name = "Name is required";
    if (!img || img.trim() === "") errors.img = "Image URL is required";
    if (price === undefined || price === null || price === "") errors.price = "Price is required";
    if (Object.keys(errors).length > 0) return res.status(400).json({ errors });

    const q = "UPDATE Fruits_info SET name = ?, img = ?, price = ? WHERE id = ?";
    db.query(q, [name, img, price, id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ message: "Fruit updated successfully" });
    });
});

app.delete('/delete/:id', (req, res) => {
    const { id } = req.params;
    db.query("DELETE FROM Fruits_info WHERE id = ?", [id], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(200).json({ message: "Fruit deleted successfully" });
    });
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
