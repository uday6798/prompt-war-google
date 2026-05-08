const express = require('express');
const path = require('path');
const app = express();

// Use the PORT environment variable provided by Cloud Run, or default to 8080
const PORT = process.env.PORT || 8080;

// Serve static files from the current directory
app.use(express.static(__dirname));

// Route for the main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Health check endpoint for Cloud Run
app.get('/health', (req, res) => {
    res.status(200).send('OK');
});

app.listen(PORT, () => {
    console.log(`Wanderlust Travel Planner running on port ${PORT}`);
});
