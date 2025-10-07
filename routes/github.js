const express = require('express');
const axios = require('axios');
const router = express.Router();

// Mock data for demonstration
const mockUserData = {
    username: 'demo-user',
    name: 'Demo User',
    avatar_url: 'https://via.placeholder.com/150',
    public_repos: 24,
    followers: 45,
    following: 32
};

const mockRepoData = [
    { name: 'web-app', stars: 15, forks: 8, language: 'JavaScript' },
    { name: 'api-server', stars: 8, forks: 3, language: 'Node.js' },
    { name: 'mobile-app', stars: 12, forks: 5, language: 'React Native' },
    { name: 'docs', stars: 3, forks: 1, language: 'Markdown' }
];

const mockActivityData = {
    commits: 142,
    prs: 23,
    issues: 15,
    productivity: 87,
    languages: [
        { language: 'JavaScript', percentage: 45 },
        { language: 'TypeScript', percentage: 25 },
        { language: 'Python', percentage: 15 },
        { language: 'CSS', percentage: 10 },
        { language: 'Other', percentage: 5 }
    ]
};

// GitHub API integration routes
router.get('/stats', async (req, res) => {
    try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        res.json(mockActivityData);
    } catch (error) {
        console.error('Error fetching stats:', error);
        res.status(500).json({ error: 'Failed to fetch GitHub stats' });
    }
});

router.get('/repositories', async (req, res) => {
    try {
        await new Promise(resolve => setTimeout(resolve, 800));
        res.json(mockRepoData);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch repositories' });
    }
});

router.get('/user', async (req, res) => {
    try {
        await new Promise(resolve => setTimeout(resolve, 600));
        res.json(mockUserData);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch user data' });
    }
});

router.get('/activity', async (req, res) => {
    try {
        const period = req.query.period || 'week';
        const activityData = generateActivityData(period);
        
        await new Promise(resolve => setTimeout(resolve, 500));
        res.json(activityData);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch activity data' });
    }
});

function generateActivityData(period) {
    const days = period === 'week' ? 7 : period === 'month' ? 30 : 365;
    
    return {
        labels: Array.from({length: days}, (_, i) => {
            if (period === 'week') return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][i];
            return `Day ${i + 1}`;
        }),
        datasets: [
            {
                label: 'Commits',
                data: Array.from({length: days}, () => Math.floor(Math.random() * 20)),
                borderColor: '#2D6FF7',
                backgroundColor: 'rgba(45, 111, 247, 0.1)',
                tension: 0.4
            },
            {
                label: 'Pull Requests',
                data: Array.from({length: days}, () => Math.floor(Math.random() * 5)),
                borderColor: '#28A745',
                backgroundColor: 'rgba(40, 167, 69, 0.1)',
                tension: 0.4
            },
            {
                label: 'Issues',
                data: Array.from({length: days}, () => Math.floor(Math.random() * 8)),
                borderColor: '#DC3545',
                backgroundColor: 'rgba(220, 53, 69, 0.1)',
                tension: 0.4
            }
        ]
    };
}

module.exports = router;