const express = require('express');
const authRouter = require('./auth');
const app = express();
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Health Check!');
});

module.exports = app;

