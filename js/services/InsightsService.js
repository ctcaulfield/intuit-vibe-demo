// Insights Service - Manages AI-powered insights generation and processing
class InsightsService {
    constructor() {
        this.mockData = new MockDataService();
        this.currentInsights = [];
        this.dismissedInsights = new Set();
    }

    // Generate fresh insights based on current data
    async generateInsights() {
        // Simulate API call delay for realistic feel
        await this.simulateDelay(800);
        
        const insights = this.mockData.generateInsights()
            .filter(insight => !this.dismissedInsights.has(insight.title))
            .map(insight => this.enrichInsight(insight));
        
        this.currentInsights = insights;
        return insights;
    }

    // Enrich insight with additional computed data
    enrichInsight(insight) {
        return {
            ...insight,
            id: this.generateInsightId(insight.title),
            timestamp: new Date(),
            priorityColor: this.getPriorityColor(insight.type),
            confidenceBadge: this.getConfidenceBadge(insight.confidence),
            actionUrl: this.getActionUrl(insight.actionType),
            formattedImpact: this.formatImpact(insight.impact)
        };
    }

    // Generate unique insight ID
    generateInsightId(title) {
        return title.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now();
    }

    // Get priority color for styling
    getPriorityColor(type) {
        const colors = {
            urgent: '#dc3545',      // Red
            important: '#fd7e14',   // Orange  
            optimization: '#0d6efd' // Blue
        };
        return colors[type] || colors.optimization;
    }

    // Get confidence badge styling
    getConfidenceBadge(confidence) {
        const badges = {
            high: { text: 'High Confidence', class: 'confidence-high', color: '#198754' },
            medium: { text: 'Medium Confidence', class: 'confidence-medium', color: '#fd7e14' },
            low: { text: 'Low Confidence', class: 'confidence-low', color: '#6c757d' }
        };
        return badges[confidence] || badges.medium;
    }

    // Get action URL based on type
    getActionUrl(actionType) {
        const urls = {
            schedule: '#/campaigns/create',
            settings: '#/account/sending-frequency', 
            details: '#/reports/insights',
            optimize: '#/campaigns/templates'
        };
        return urls[actionType] || '#/dashboard';
    }

    // Format impact text for display
    formatImpact(impact) {
        if (impact.includes('$')) {
            return impact;
        }
        return impact.charAt(0).toUpperCase() + impact.slice(1);
    }

    // Dismiss an insight
    dismissInsight(insightId, reason = 'not-helpful') {
        const insight = this.currentInsights.find(i => i.id === insightId);
        if (insight) {
            this.dismissedInsights.add(insight.title);
            this.currentInsights = this.currentInsights.filter(i => i.id !== insightId);
            
            // Log dismissal for analytics (in real app)
            console.log(`Insight dismissed: ${insight.title}, Reason: ${reason}`);
        }
    }

    // Get current performance metrics
    getCurrentMetrics() {
        return this.mockData.getCurrentMetrics();
    }

    // Get benchmark comparison
    getBenchmarkComparison(industry) {
        return this.mockData.getBenchmarkComparison(industry);
    }

    // Check if insights need refresh (e.g., when date range changes)
    shouldRefreshInsights(dateRange) {
        // In a real implementation, this would check if data has changed
        return true;
    }

    // Simulate API delay for realistic UX
    simulateDelay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Get insight priority weight for sorting
    getPriorityWeight(insight) {
        const weights = {
            urgent: 100,
            important: 75,
            optimization: 50
        };
        return weights[insight.type] || 0;
    }

    // Calculate revenue impact in dollars
    calculateRevenueImpact(improvementPercent, currentMetrics) {
        const currentClicks = parseFloat(currentMetrics.clickRate);
        const improvedClicks = currentClicks * (1 + improvementPercent / 100);
        const additionalClicks = improvedClicks - currentClicks;
        
        // Assuming 500 monthly recipients, $2.50 per click, $15 avg order
        const monthlyRecipients = 500;
        const revenuePerClick = 2.5 * 15; // $37.50
        
        return Math.round(additionalClicks * monthlyRecipients * revenuePerClick / 100);
    }

    // Generate contextual recommendations based on performance
    generateContextualRecommendations(metrics) {
        const recommendations = [];
        
        const openRate = parseFloat(metrics.openRate);
        const clickRate = parseFloat(metrics.clickRate);
        
        // Subject line recommendations
        if (openRate < 20) {
            recommendations.push({
                type: 'subject-line',
                text: 'Try A/B testing subject lines to improve open rates',
                priority: 'high'
            });
        }
        
        // Content recommendations  
        if (clickRate < 3) {
            recommendations.push({
                type: 'content',
                text: 'Add more compelling call-to-action buttons',
                priority: 'medium'
            });
        }
        
        // Timing recommendations
        recommendations.push({
            type: 'timing',
            text: 'Tuesday 10 AM shows 23% better performance for your audience',
            priority: 'medium'
        });
        
        return recommendations;
    }
}

// Export for use in other modules
window.InsightsService = InsightsService;
