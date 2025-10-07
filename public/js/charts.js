class ChartManager {
    constructor() {
        this.charts = new Map(); // Use Map instead of object
        this.chartInstances = new Map(); // Track chart instances
    }

    initializeCharts() {
        // Destroy existing charts first
        this.destroyAllCharts();
        
        this.createActivityChart();
        this.createLanguageChart();
        this.createHealthChart();
        this.createContributionChart();
    }

    createActivityChart() {
        const ctx = document.getElementById('activityChart');
        if (!ctx) return;

        // Destroy existing chart if any
        if (this.chartInstances.has('activity')) {
            this.chartInstances.get('activity').destroy();
        }

        const chart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [
                    {
                        label: 'Commits',
                        data: [12, 19, 8, 15, 12, 18, 10],
                        borderColor: '#2D6FF7',
                        backgroundColor: 'rgba(45, 111, 247, 0.1)',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4
                    },
                    {
                        label: 'Pull Requests',
                        data: [2, 3, 1, 4, 2, 3, 1],
                        borderColor: '#28A745',
                        backgroundColor: 'rgba(40, 167, 69, 0.1)',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0,0,0,0.1)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });

        this.chartInstances.set('activity', chart);
    }

    createLanguageChart() {
        const ctx = document.getElementById('languageChart');
        if (!ctx) return;

        if (this.chartInstances.has('language')) {
            this.chartInstances.get('language').destroy();
        }

        const chart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['JavaScript', 'TypeScript', 'Python', 'CSS', 'HTML'],
                datasets: [{
                    data: [35, 25, 20, 12, 8],
                    backgroundColor: [
                        '#F7DF1E', '#3178C6', '#3776AB', '#1572B6', '#E34F26'
                    ],
                    borderWidth: 2,
                    borderColor: '#ffffff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom'
                    }
                },
                cutout: '65%'
            }
        });

        this.chartInstances.set('language', chart);
    }

    createHealthChart() {
        const ctx = document.getElementById('healthChart');
        if (!ctx) return;

        if (this.chartInstances.has('health')) {
            this.chartInstances.get('health').destroy();
        }

        const chart = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['Activity', 'Quality', 'Collaboration', 'Documentation', 'Testing'],
                datasets: [{
                    label: 'Repository Health',
                    data: [85, 92, 78, 65, 88],
                    backgroundColor: 'rgba(45, 111, 247, 0.2)',
                    borderColor: '#2D6FF7',
                    borderWidth: 2,
                    pointBackgroundColor: '#2D6FF7',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            stepSize: 20
                        },
                        grid: {
                            color: 'rgba(0,0,0,0.1)'
                        }
                    }
                }
            }
        });

        this.chartInstances.set('health', chart);
    }

    createContributionChart() {
        const ctx = document.getElementById('contributionChart');
        if (!ctx) return;

        if (this.chartInstances.has('contribution')) {
            this.chartInstances.get('contribution').destroy();
        }

        const chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Commits', 'PRs', 'Issues', 'Reviews', 'Comments'],
                datasets: [{
                    data: [142, 23, 15, 34, 67],
                    backgroundColor: [
                        '#2D6FF7', '#28A745', '#DC3545', '#FFC107', '#6C757D'
                    ],
                    borderWidth: 0,
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(0,0,0,0.1)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        }
                    }
                }
            }
        });

        this.chartInstances.set('contribution', chart);
    }

    updateCharts(data) {
        // Update activity chart
        if (this.chartInstances.has('activity') && data.activity) {
            const activityChart = this.chartInstances.get('activity');
            activityChart.data = data.activity;
            activityChart.update('none'); // 'none' prevents animation to reduce CPU usage
        }

        // Update language chart
        if (this.chartInstances.has('language') && data.languages) {
            const languageChart = this.chartInstances.get('language');
            languageChart.data = data.languages;
            languageChart.update('none');
        }

        // Update health chart
        if (this.chartInstances.has('health') && data.health) {
            const healthChart = this.chartInstances.get('health');
            healthChart.data.datasets[0].data = data.health;
            healthChart.update('none');
        }

        // Update contribution chart
        if (this.chartInstances.has('contribution') && data.contributions) {
            const contributionChart = this.chartInstances.get('contribution');
            contributionChart.data.datasets[0].data = data.contributions;
            contributionChart.update('none');
        }
    }

    destroyAllCharts() {
        this.chartInstances.forEach((chart, key) => {
            try {
                chart.destroy();
            } catch (error) {
                console.error(`Error destroying chart ${key}:`, error);
            }
        });
        this.chartInstances.clear();
    }

    // Clean up when needed
    destroy() {
        this.destroyAllCharts();
    }
}

// Initialize chart manager only once
let chartManager = null;

document.addEventListener('DOMContentLoaded', () => {
    if (!chartManager) {
        chartManager = new ChartManager();
        chartManager.initializeCharts();
    }
});

// Clean up on page unload
window.addEventListener('beforeunload', () => {
    if (chartManager) {
        chartManager.destroy();
        chartManager = null;
    }
});