class GitHubAnalytics {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initializeCharts();
        this.loadSampleData();
        this.setupTheme();
    }

    setupEventListeners() {
        // Theme toggle
        document.getElementById('themeToggle').addEventListener('click', () => {
            this.toggleTheme();
        });

        // Login button
        document.getElementById('loginBtn').addEventListener('click', () => {
            this.connectGitHub();
        });

        // Get started button
        document.getElementById('getStartedBtn').addEventListener('click', () => {
            this.scrollToDashboard();
        });

        // Chart period controls
        document.querySelectorAll('.btn-control').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.handlePeriodChange(e.target);
            });
        });
    }

    setupTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        this.updateThemeIcon(savedTheme);
    }

    toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        this.updateThemeIcon(newTheme);
    }

    updateThemeIcon(theme) {
        const icon = document.querySelector('#themeToggle i');
        icon.className = theme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }

    connectGitHub() {
        // Simulate GitHub OAuth flow
        this.showNotification('Connecting to GitHub...', 'info');
        
        setTimeout(() => {
            this.showNotification('Successfully connected to GitHub!', 'success');
            this.loadRealData();
        }, 2000);
    }

    scrollToDashboard() {
        document.getElementById('dashboard').scrollIntoView({ 
            behavior: 'smooth' 
        });
    }

    handlePeriodChange(button) {
        // Update active state
        document.querySelectorAll('.btn-control').forEach(btn => {
            btn.classList.remove('active');
        });
        button.classList.add('active');

        // Update charts based on period
        const period = button.textContent.toLowerCase();
        this.updateCharts(period);
    }

    loadSampleData() {
        // Sample data for demo
        const sampleData = {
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

        this.updateStats(sampleData);
    }

    loadRealData() {
        // This would connect to your backend API
        fetch('/api/github/stats')
            .then(response => response.json())
            .then(data => {
                this.updateStats(data);
                this.updateCharts('week');
            })
            .catch(error => {
                console.error('Error loading data:', error);
                this.showNotification('Error loading data', 'error');
            });
    }

    updateStats(data) {
        document.getElementById('totalCommits').textContent = data.commits.toLocaleString();
        document.getElementById('totalPRs').textContent = data.prs.toLocaleString();
        document.getElementById('totalIssues').textContent = data.issues.toLocaleString();
        document.getElementById('productivityScore').textContent = data.productivity;
    }

    updateCharts(period) {
        // This would fetch new chart data based on period
        const chartData = this.generateChartData(period);
        window.chartManager.updateCharts(chartData);
    }

    generateChartData(period) {
        // Generate sample chart data based on period
        return {
            activity: this.generateActivityData(period),
            languages: this.generateLanguageData(),
            health: this.generateHealthData(),
            contributions: this.generateContributionData()
        };
    }

    generateActivityData(period) {
        const days = period === 'week' ? 7 : period === 'month' ? 30 : 365;
        return {
            labels: Array.from({length: days}, (_, i) => `Day ${i + 1}`),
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
                }
            ]
        };
    }

    generateLanguageData() {
        return {
            labels: ['JavaScript', 'TypeScript', 'Python', 'CSS', 'HTML', 'Other'],
            datasets: [{
                data: [35, 25, 15, 12, 8, 5],
                backgroundColor: [
                    '#F7DF1E', '#3178C6', '#3776AB', '#1572B6', '#E34F26', '#6C757D'
                ]
            }]
        };
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button onclick="this.parentElement.remove()">&times;</button>
        `;

        // Add styles
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            padding: 1rem 1.5rem;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            border-left: 4px solid ${this.getNotificationColor(type)};
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 1rem;
        `;

        document.body.appendChild(notification);

        // Auto remove after 3 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 3000);
    }

    getNotificationColor(type) {
        const colors = {
            info: '#2D6FF7',
            success: '#28A745',
            error: '#DC3545',
            warning: '#FFC107'
        };
        return colors[type] || colors.info;
    }
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    window.githubAnalytics = new GitHubAnalytics();
});