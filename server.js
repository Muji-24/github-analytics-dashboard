const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Import routes
const authRoutes = require('./routes/auth');
const githubRoutes = require('./routes/github');
const analyticsRoutes = require('./routes/analytics');

// Use routes
app.use('/auth', authRoutes);
app.use('/api/github', githubRoutes);
app.use('/api/analytics', analyticsRoutes);

// Serve main page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});

// API test endpoint
app.get('/api/test', (req, res) => {
    res.json({ 
        message: 'API is working!',
        data: {
            commits: 142,
            prs: 23,
            issues: 15
        }
    });
});

// Handle 404 for specific API routes that don't exist
app.use('/api', (req, res) => {
    res.status(404).json({ 
        error: 'API endpoint not found',
        path: req.path,
        method: req.method,
        available_endpoints: [
            '/api/test',
            '/api/github/stats',
            '/api/github/repositories', 
            '/api/github/user',
            '/api/github/activity',
            '/api/analytics/productivity',
            '/api/analytics/team',
            '/api/analytics/insights'
        ]
    });
});

// Handle all other non-API routes - serve index.html for SPA
app.use((req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Global error handler
app.use((error, req, res, next) => {
    console.error('Server error:', error);
    res.status(500).json({ 
        error: 'Internal server error',
        message: error.message
    });
});

app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📊 GitHub Analytics Dashboard ready!`);
    console.log(`⚡ Environment: ${process.env.NODE_ENV || 'development'}`);
});