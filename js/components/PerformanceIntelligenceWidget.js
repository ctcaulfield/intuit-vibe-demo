// Performance Intelligence Widget - Main component for AI-powered insights
class PerformanceIntelligenceWidget {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.insightsService = new InsightsService();
        this.isLoading = false;
        this.insights = [];
        
        this.init();
    }

    // Initialize the widget
    async init() {
        this.render();
        await this.loadInsights();
        this.attachEventListeners();
    }

    // Render the initial widget structure
    render() {
        this.container.innerHTML = `
            <section class="performance-intelligence-widget">
                <div class="widget-header">
                    <div class="header-left">
                        <h2 class="widget-title">
                            <i class="fas fa-brain"></i>
                            Performance Intelligence
                        </h2>
                        <p class="widget-subtitle">AI-powered insights to optimize your campaigns</p>
                    </div>
                    <div class="header-right">
                        <button class="refresh-btn" id="refreshInsights" title="Refresh insights">
                            <i class="fas fa-sync-alt"></i>
                        </button>
                    </div>
                </div>
                
                <div class="widget-content">
                    <div class="insights-container" id="insightsContainer">
                        ${this.renderLoadingState()}
                    </div>
                </div>
            </section>
        `;
    }

    // Render loading skeleton
    renderLoadingState() {
        return `
            <div class="loading-skeleton">
                <div class="skeleton-card">
                    <div class="skeleton-header"></div>
                    <div class="skeleton-line"></div>
                    <div class="skeleton-line short"></div>
                    <div class="skeleton-actions"></div>
                </div>
                <div class="skeleton-card">
                    <div class="skeleton-header"></div>
                    <div class="skeleton-line"></div>
                    <div class="skeleton-line short"></div>
                    <div class="skeleton-actions"></div>
                </div>
                <div class="skeleton-card">
                    <div class="skeleton-header"></div>
                    <div class="skeleton-line"></div>
                    <div class="skeleton-line short"></div>
                    <div class="skeleton-actions"></div>
                </div>
            </div>
        `;
    }

    // Load insights from service
    async loadInsights() {
        this.setLoadingState(true);
        
        try {
            this.insights = await this.insightsService.generateInsights();
            this.renderInsights();
        } catch (error) {
            console.error('Failed to load insights:', error);
            this.renderError();
        } finally {
            this.setLoadingState(false);
        }
    }

    // Set loading state
    setLoadingState(loading) {
        this.isLoading = loading;
        const refreshBtn = document.getElementById('refreshInsights');
        if (refreshBtn) {
            refreshBtn.disabled = loading;
            const icon = refreshBtn.querySelector('i');
            if (loading) {
                icon.classList.add('fa-spin');
            } else {
                icon.classList.remove('fa-spin');
            }
        }
    }

    // Render insights cards
    renderInsights() {
        const container = document.getElementById('insightsContainer');
        
        if (this.insights.length === 0) {
            container.innerHTML = this.renderEmptyState();
            return;
        }

        const insightsHtml = this.insights.map(insight => this.renderInsightCard(insight)).join('');
        
        container.innerHTML = `
            <div class="insights-grid">
                ${insightsHtml}
            </div>
        `;

        // Add entrance animations
        this.animateInsights();
    }

    // Render individual insight card
    renderInsightCard(insight) {
        return `
            <div class="insight-card" data-insight-id="${insight.id}" data-type="${insight.type}">
                <div class="card-border" style="border-left-color: ${insight.priorityColor}"></div>
                
                <div class="card-header">
                    <div class="card-title-row">
                        <h3 class="card-title">${insight.title}</h3>
                        <button class="dismiss-btn" data-insight-id="${insight.id}" title="Dismiss">
                            <i class="fas fa-times"></i>
                        </button>
                    </div>
                    <div class="confidence-badge ${insight.confidenceBadge.class}" 
                         style="color: ${insight.confidenceBadge.color}">
                        <i class="fas fa-check-circle"></i>
                        ${insight.confidenceBadge.text}
                    </div>
                </div>

                <div class="card-content">
                    <p class="insight-description">${insight.description}</p>
                    <p class="insight-reasoning">
                        <i class="fas fa-lightbulb"></i>
                        ${insight.reasoning}
                    </p>
                    
                    <div class="impact-metric">
                        <span class="impact-label">Expected Impact:</span>
                        <span class="impact-value">${insight.formattedImpact}</span>
                    </div>
                </div>

                <div class="card-actions">
                    <button class="action-btn primary" 
                            data-action-url="${insight.actionUrl}"
                            data-insight-id="${insight.id}">
                        ${insight.actionText}
                        <i class="fas fa-arrow-right"></i>
                    </button>
                    <button class="action-btn secondary" 
                            data-insight-id="${insight.id}"
                            onclick="this.closest('.insight-card').querySelector('.more-details').style.display = 
                                     this.closest('.insight-card').querySelector('.more-details').style.display === 'none' ? 'block' : 'none'">
                        Details
                        <i class="fas fa-chevron-down"></i>
                    </button>
                </div>

                <div class="more-details" style="display: none;">
                    <div class="details-content">
                        <h4>Why this matters:</h4>
                        <p>${this.getDetailedExplanation(insight)}</p>
                        
                        <h4>Confidence Score:</h4>
                        <div class="confidence-score">
                            <div class="score-bar">
                                <div class="score-fill" style="width: ${insight.confidenceScore}%; background-color: ${insight.priorityColor}"></div>
                            </div>
                            <span class="score-text">${insight.confidenceScore}%</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    // Get detailed explanation for insight
    getDetailedExplanation(insight) {
        const explanations = {
            'Optimal Send Time Opportunity': 'Our analysis of your campaign data shows consistent patterns in when your audience is most engaged. Tuesday mornings align with professional routines and email checking habits.',
            'Audience Fatigue Detected': 'When audiences receive emails too frequently, engagement naturally declines. This pattern often leads to unsubscribes and spam complaints if not addressed.',
            'Deliverability Risk': 'Email providers monitor engagement rates to determine inbox placement. Declining engagement can signal to ISPs that your content is less relevant.',
            'Above Industry Average': 'Your performance metrics exceed industry standards, indicating effective email marketing practices that should be maintained and leveraged.',
            'Revenue Growth Opportunity': 'Small improvements in engagement rates compound significantly over time, especially when multiplied across your entire subscriber base.'
        };
        
        return explanations[insight.title] || 'This insight is based on analysis of your recent campaign performance and industry best practices.';
    }

    // Render empty state
    renderEmptyState() {
        return `
            <div class="empty-state">
                <i class="fas fa-chart-line"></i>
                <h3>No insights available</h3>
                <p>We need more campaign data to generate insights. Send a few campaigns and check back soon!</p>
            </div>
        `;
    }

    // Render error state
    renderError() {
        const container = document.getElementById('insightsContainer');
        container.innerHTML = `
            <div class="error-state">
                <i class="fas fa-exclamation-triangle"></i>
                <h3>Unable to load insights</h3>
                <p>Please try again later or contact support if the problem persists.</p>
                <button class="retry-btn" onclick="window.performanceWidget.loadInsights()">
                    <i class="fas fa-redo"></i> Try Again
                </button>
            </div>
        `;
    }

    // Animate insights entrance
    animateInsights() {
        const cards = document.querySelectorAll('.insight-card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                card.style.transition = 'opacity 0.5s ease-out, transform 0.5s ease-out';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 150);
        });
    }

    // Attach event listeners
    attachEventListeners() {
        // Refresh button
        const refreshBtn = document.getElementById('refreshInsights');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => this.handleRefresh());
        }

        // Delegate event listeners for dynamic content
        this.container.addEventListener('click', (e) => {
            // Dismiss insight
            if (e.target.closest('.dismiss-btn')) {
                const insightId = e.target.closest('.dismiss-btn').dataset.insightId;
                this.handleDismiss(insightId);
            }

            // Action button clicks
            if (e.target.closest('.action-btn.primary')) {
                const button = e.target.closest('.action-btn.primary');
                const actionUrl = button.dataset.actionUrl;
                const insightId = button.dataset.insightId;
                this.handleActionClick(actionUrl, insightId);
            }
        });

        // Listen for date range changes
        document.addEventListener('dateRangeChanged', () => {
            this.handleDateRangeChange();
        });
    }

    // Handle refresh button click
    async handleRefresh() {
        if (this.isLoading) return;
        await this.loadInsights();
    }

    // Handle insight dismissal
    handleDismiss(insightId) {
        const card = document.querySelector(`[data-insight-id="${insightId}"]`);
        if (card) {
            // Animate out
            card.style.transition = 'opacity 0.3s ease-out, transform 0.3s ease-out';
            card.style.opacity = '0';
            card.style.transform = 'translateX(-20px)';
            
            setTimeout(() => {
                this.insightsService.dismissInsight(insightId);
                card.remove();
                
                // If no more insights, show empty state
                if (document.querySelectorAll('.insight-card').length === 0) {
                    document.getElementById('insightsContainer').innerHTML = this.renderEmptyState();
                }
            }, 300);
        }
    }

    // Handle action button clicks
    handleActionClick(actionUrl, insightId) {
        // In a real app, this would navigate to the appropriate page
        console.log(`Action clicked for insight ${insightId}: ${actionUrl}`);
        
        // For demo, show a success message
        this.showActionFeedback(insightId);
    }

    // Show feedback after action click
    showActionFeedback(insightId) {
        const card = document.querySelector(`[data-insight-id="${insightId}"]`);
        if (card) {
            const feedback = document.createElement('div');
            feedback.className = 'action-feedback';
            feedback.innerHTML = `
                <i class="fas fa-check"></i>
                Action logged! In a real app, this would navigate to the relevant feature.
            `;
            
            card.appendChild(feedback);
            
            setTimeout(() => {
                feedback.remove();
            }, 3000);
        }
    }

    // Handle date range changes
    async handleDateRangeChange() {
        if (this.insightsService.shouldRefreshInsights()) {
            await this.loadInsights();
        }
    }

    // Public method to update with new date range
    async updateDateRange(dateRange) {
        this.currentDateRange = dateRange;
        await this.loadInsights();
    }
}

// Export for global access
window.PerformanceIntelligenceWidget = PerformanceIntelligenceWidget;
