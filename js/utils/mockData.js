// Mock data for Performance Intelligence Widget
// Simulates 90 days of campaign data and AI insights

class MockDataService {
    constructor() {
        this.campaignData = this.generateCampaignData();
        this.industryBenchmarks = this.generateIndustryBenchmarks();
        this.insightTemplates = this.generateInsightTemplates();
    }

    // Generate 90 days of realistic campaign data
    generateCampaignData() {
        const campaigns = [];
        const today = new Date();
        
        // Generate 12 campaigns over 90 days
        for (let i = 0; i < 12; i++) {
            const daysAgo = Math.floor(Math.random() * 90);
            const campaignDate = new Date(today.getTime() - (daysAgo * 24 * 60 * 60 * 1000));
            
            // Vary performance based on day of week and time trends
            const dayOfWeek = campaignDate.getDay();
            const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
            const isOptimalDay = dayOfWeek === 2 || dayOfWeek === 3; // Tuesday/Wednesday
            
            // Base rates with realistic variation
            let openRate = 20 + (Math.random() * 15); // 20-35%
            let clickRate = 3 + (Math.random() * 5); // 3-8%
            
            // Apply day-of-week effects
            if (isWeekend) {
                openRate *= 0.8; // Weekend penalty
                clickRate *= 0.7;
            } else if (isOptimalDay) {
                openRate *= 1.15; // Optimal day bonus
                clickRate *= 1.23; // 23% better performance on Tuesday
            }
            
            // Add audience fatigue effect for recent campaigns
            if (daysAgo < 14) {
                openRate *= 0.85; // Recent fatigue
                clickRate *= 0.8;
            }
            
            const recipients = 200 + Math.floor(Math.random() * 300);
            const opens = Math.floor(recipients * (openRate / 100));
            const clicks = Math.floor(opens * (clickRate / 100));
            const unsubscribes = Math.floor(recipients * 0.002 * Math.random());
            
            campaigns.push({
                id: `campaign_${i}`,
                name: `Campaign ${i + 1}`,
                date: campaignDate,
                recipients,
                opens,
                clicks,
                unsubscribes,
                openRate: (opens / recipients * 100).toFixed(1),
                clickRate: (clicks / recipients * 100).toFixed(1),
                clicksPerOpen: opens > 0 ? (clicks / opens * 100).toFixed(1) : 0,
                dayOfWeek,
                revenue: clicks * 2.5 * 15 // $2.50 per click, $15 avg order
            });
        }
        
        return campaigns.sort((a, b) => b.date - a.date);
    }

    // Industry benchmark data
    generateIndustryBenchmarks() {
        return {
            retail: { openRate: 18.0, clickRate: 2.5, industry: 'Retail' },
            b2b: { openRate: 21.3, clickRate: 3.1, industry: 'B2B Services' },
            nonprofit: { openRate: 25.2, clickRate: 2.8, industry: 'Nonprofit' },
            saas: { openRate: 19.8, clickRate: 4.2, industry: 'SaaS/Technology' },
            healthcare: { openRate: 22.1, clickRate: 2.9, industry: 'Healthcare' }
        };
    }

    // Template insights for different scenarios
    generateInsightTemplates() {
        return {
            optimalSendTime: {
                type: 'optimization',
                priority: 3,
                title: 'Optimal Send Time Opportunity',
                description: 'Your Tuesday campaigns perform 23% better than average',
                reasoning: 'Analysis of your last 90 days shows Tuesday 10 AM consistently delivers higher engagement',
                confidence: 'high',
                confidenceScore: 85,
                impact: '$340 additional monthly revenue',
                actionText: 'Schedule Next Campaign',
                actionType: 'schedule'
            },
            audienceFatigue: {
                type: 'urgent',
                priority: 1,
                title: 'Audience Fatigue Detected',
                description: 'Open rates declined 18% in the last 2 weeks',
                reasoning: 'Frequency analysis shows your audience may be experiencing email fatigue',
                confidence: 'high',
                confidenceScore: 92,
                impact: 'Preventing 25% further decline',
                actionText: 'Adjust Frequency',
                actionType: 'settings'
            },
            deliverabilityAlert: {
                type: 'urgent',
                priority: 2,
                title: 'Deliverability Risk',
                description: 'Engagement drop may impact inbox placement',
                reasoning: 'Declining engagement patterns often precede deliverability issues',
                confidence: 'medium',
                confidenceScore: 72,
                impact: 'Protect sender reputation',
                actionText: 'Review Content',
                actionType: 'details'
            },
            benchmarkOpportunity: {
                type: 'optimization',
                priority: 4,
                title: 'Above Industry Average',
                description: 'Your performance exceeds retail benchmarks by 15%',
                reasoning: 'Compared to industry average of 18% open rate, you\'re at 20.7%',
                confidence: 'high',
                confidenceScore: 95,
                impact: 'Maintain competitive advantage',
                actionText: 'View Benchmarks',
                actionType: 'details'
            },
            revenueGrowth: {
                type: 'optimization',
                priority: 2,
                title: 'Revenue Growth Opportunity',
                description: 'Improving click rate by 1% could generate $450/month',
                reasoning: 'Based on your current conversion rate and average order value',
                confidence: 'medium',
                confidenceScore: 78,
                impact: '$450 monthly revenue increase',
                actionText: 'Optimize Content',
                actionType: 'details'
            }
        };
    }

    // Get current performance metrics
    getCurrentMetrics() {
        const recentCampaigns = this.campaignData.slice(0, 5);
        const totalRecipients = recentCampaigns.reduce((sum, c) => sum + c.recipients, 0);
        const totalOpens = recentCampaigns.reduce((sum, c) => sum + c.opens, 0);
        const totalClicks = recentCampaigns.reduce((sum, c) => sum + c.clicks, 0);
        
        return {
            openRate: (totalOpens / totalRecipients * 100).toFixed(1),
            clickRate: (totalClicks / totalRecipients * 100).toFixed(1),
            clicksPerOpen: totalOpens > 0 ? (totalClicks / totalOpens * 100).toFixed(1) : 0,
            totalRevenue: recentCampaigns.reduce((sum, c) => sum + c.revenue, 0)
        };
    }

    // Generate insights based on current data
    generateInsights() {
        const metrics = this.getCurrentMetrics();
        const insights = [];
        const templates = this.insightTemplates;
        
        // Check for audience fatigue (recent performance decline)
        const recent = this.campaignData.slice(0, 3);
        const older = this.campaignData.slice(3, 6);
        const recentAvgOpen = recent.reduce((sum, c) => sum + parseFloat(c.openRate), 0) / recent.length;
        const olderAvgOpen = older.reduce((sum, c) => sum + parseFloat(c.openRate), 0) / older.length;
        
        if (recentAvgOpen < olderAvgOpen * 0.85) {
            insights.push({
                ...templates.audienceFatigue,
                description: `Open rates declined ${((olderAvgOpen - recentAvgOpen) / olderAvgOpen * 100).toFixed(0)}% in recent campaigns`
            });
        }
        
        // Check optimal send time opportunity
        const tuesdayPerformance = this.campaignData.filter(c => c.dayOfWeek === 2);
        const avgPerformance = this.campaignData.reduce((sum, c) => sum + parseFloat(c.openRate), 0) / this.campaignData.length;
        
        if (tuesdayPerformance.length > 0) {
            const tuesdayAvg = tuesdayPerformance.reduce((sum, c) => sum + parseFloat(c.openRate), 0) / tuesdayPerformance.length;
            if (tuesdayAvg > avgPerformance * 1.1) {
                insights.push(templates.optimalSendTime);
            }
        }
        
        // Check benchmark performance
        const currentOpenRate = parseFloat(metrics.openRate);
        const retailBenchmark = this.industryBenchmarks.retail.openRate;
        
        if (currentOpenRate > retailBenchmark) {
            const improvement = ((currentOpenRate - retailBenchmark) / retailBenchmark * 100).toFixed(0);
            insights.push({
                ...templates.benchmarkOpportunity,
                description: `Your performance exceeds retail benchmarks by ${improvement}%`
            });
        }
        
        // Always include revenue opportunity
        insights.push(templates.revenueGrowth);
        
        // Sort by priority and return top 4
        return insights
            .sort((a, b) => a.priority - b.priority)
            .slice(0, 4);
    }

    // Get benchmark comparison
    getBenchmarkComparison(industry = 'retail') {
        const metrics = this.getCurrentMetrics();
        const benchmark = this.industryBenchmarks[industry];
        
        return {
            userOpenRate: parseFloat(metrics.openRate),
            benchmarkOpenRate: benchmark.openRate,
            userClickRate: parseFloat(metrics.clickRate),
            benchmarkClickRate: benchmark.clickRate,
            openRateDiff: (parseFloat(metrics.openRate) - benchmark.openRate).toFixed(1),
            clickRateDiff: (parseFloat(metrics.clickRate) - benchmark.clickRate).toFixed(1),
            industry: benchmark.industry
        };
    }
}

// Export for use in other modules
window.MockDataService = MockDataService;
