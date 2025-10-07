const express = require('express');
const router = express.Router();

// Analytics and insights routes
router.get('/productivity', (req, res) => {
    const productivityData = {
        score: 87,
        trend: 'up',
        weeklyAverage: 76,
        topContributions: [
            { type: 'Commits', count: 24 },
            { type: 'Code Reviews', count: 18 },
            { type: 'Issues Closed', count: 12 },
            { type: 'PRs Merged', count: 8 }
        ],
        weeklyBreakdown: [65, 72, 80, 78, 85, 82, 87]
    };
    
    res.json(productivityData);
});

router.get('/team', (req, res) => {
    const teamData = {
        members: [
            {
                name: 'John Developer',
                role: 'Senior Engineer',
                avatar: '👨‍💻',
                commits: 24,
                prs: 5,
                issues: 3,
                productivity: 92
            },
            {
                name: 'Sarah Designer',
                role: 'UI/UX Designer',
                avatar: '👩‍🎨',
                commits: 8,
                prs: 2,
                issues: 7,
                productivity: 78
            },
            {
                name: 'Mike DevOps',
                role: 'DevOps Engineer',
                avatar: '👨‍💻',
                commits: 15,
                prs: 3,
                issues: 2,
                productivity: 85
            },
            {
                name: 'Emily Tester',
                role: 'QA Engineer',
                avatar: '👩‍💻',
                commits: 6,
                prs: 1,
                issues: 12,
                productivity: 81
            }
        ],
        teamAverage: 84
    };
    
    res.json(teamData);
});

router.get('/insights', (req, res) => {
    const insights = [
        {
            type: 'positive',
            title: 'High Activity Period',
            description: 'You had 30% more commits this week compared to last week.',
            icon: '🚀'
        },
        {
            type: 'warning',
            title: 'Review Response Time',
            description: 'Average PR review time increased by 2 days. Consider allocating more review time.',
            icon: '⏰'
        },
        {
            type: 'info',
            title: 'Language Diversity',
            description: 'You\'re using 5 different programming languages across your projects.',
            icon: '💎'
        },
        {
            type: 'positive',
            title: 'Issue Resolution',
            description: 'You closed 85% of assigned issues this month. Great work!',
            icon: '✅'
        }
    ];
    
    res.json(insights);
});

module.exports = router;