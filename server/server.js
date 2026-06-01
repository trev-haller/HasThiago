const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');
const statusRoutes = require('./routes/status');
const subscribeRoutes = require('./routes/subscribe');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('src'));

// Database connection
mongoose.connect('mongodb://localhost:27017/friendStatusApp', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

// Routes
app.use('/api/status', statusRoutes);
app.use('/api/subscribe', subscribeRoutes);

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});