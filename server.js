// server.js
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const app = express();
const PORT = 3000;
const DB_FILE = './leaderboard.json';

// Middleware to allow requests from any domain (CORS) and to parse JSON
app.use(cors());
app.use(express.json());

// Function to read data from the database (JSON file)
const readDatabase = () => {
    if (!fs.existsSync(DB_FILE)) {
        return [];
    }
    const data = fs.readFileSync(DB_FILE);
    return JSON.parse(data);
};

// Function to write data to the database
const writeDatabase = (data) => {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
};

// Route (URL) to get the leaderboard list
app.get('/scores', (req, res) => {
    const scores = readDatabase();
    // Sort scores from highest to lowest
    scores.sort((a, b) => b.score - a.score);
    res.json(scores);
});

// Route (URL) to save a new score
app.post('/scores', (req, res) => {
    const scores = readDatabase();
    const newScore = {
        name: req.body.name,
        score: req.body.score,
        // Add a timestamp for the record
        date: new Date().toISOString()
    };
    scores.push(newScore);
    writeDatabase(scores);
    res.status(201).json({ message: 'Score saved successfully!' });
});

app.listen(PORT, () => {
    console.log(`Server sedang berjalan di http://localhost:${PORT}`);
});