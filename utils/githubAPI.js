const axios = require('axios');

class GitHubAPI {
    constructor(accessToken) {
        this.accessToken = accessToken;
        this.baseURL = 'https://api.github.com';
        this.client = axios.create({
            baseURL: this.baseURL,
            headers: {
                'Authorization': `token ${this.accessToken}`,
                'Accept': 'application/vnd.github.v3+json',
                'User-Agent': 'GitHub-Analytics-Dashboard'
            }
        });
    }

    async getUserData() {
        try {
            const response = await this.client.get('/user');
            return response.data;
        } catch (error) {
            console.error('Error fetching user data:', error);
            throw error;
        }
    }

    async getUserRepositories() {
        try {
            const response = await this.client.get('/user/repos', {
                params: {
                    sort: 'updated',
                    direction: 'desc',
                    per_page: 100
                }
            });
            return response.data;
        } catch (error) {
            console.error('Error fetching repositories:', error);
            throw error;
        }
    }

    async getRepositoryLanguages(owner, repo) {
        try {
            const response = await this.client.get(`/repos/${owner}/${repo}/languages`);
            return response.data;
        } catch (error) {
            console.error('Error fetching languages:', error);
            return {};
        }
    }

    // Add more GitHub API methods as needed
}

module.exports = GitHubAPI;