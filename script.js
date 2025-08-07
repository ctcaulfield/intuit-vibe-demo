// Dashboard JavaScript functionality

document.addEventListener('DOMContentLoaded', function() {
    // Initialize dashboard features
    initSidebarToggle();
    initDateSelector();
    initSearchFunctionality();
    initTooltips();
    initAnimations();
    
    // Initialize Performance Intelligence Widget
    initPerformanceIntelligenceWidget();
});

// Initialize the Performance Intelligence Widget
function initPerformanceIntelligenceWidget() {
    console.log('Initializing Performance Intelligence Widget...');
    
    // Check if container exists
    const container = document.getElementById('performanceIntelligenceWidget');
    if (!container) {
        console.error('Widget container not found!');
        return;
    }
    
    // Check if class is available
    if (typeof PerformanceIntelligenceWidget === 'undefined') {
        console.error('PerformanceIntelligenceWidget class not loaded!');
        return;
    }
    
    try {
        // Create global widget instance
        window.performanceWidget = new PerformanceIntelligenceWidget('performanceIntelligenceWidget');
        console.log('Widget initialized successfully!');
    } catch (error) {
        console.error('Widget initialization failed:', error);
        
        // Show error message in the container
        container.innerHTML = `
            <div style="background: #f8d7da; color: #721c24; padding: 16px; border-radius: 8px; margin: 20px 0;">
                <h3>Performance Intelligence Widget Error</h3>
                <p>Failed to load: ${error.message}</p>
                <p>Check console for details.</p>
            </div>
        `;
    }
}

// Sidebar toggle for mobile
function initSidebarToggle() {
    const sidebar = document.querySelector('.sidebar');
    const mainContent = document.querySelector('.main-content');
    
    // Create mobile menu button
    const menuButton = document.createElement('button');
    menuButton.className = 'mobile-menu-btn';
    menuButton.innerHTML = '<i class="fas fa-bars"></i>';
    menuButton.style.cssText = `
        display: none;
        position: fixed;
        top: 20px;
        left: 20px;
        z-index: 1001;
        background: var(--primary-color);
        color: white;
        border: none;
        padding: 12px;
        border-radius: 6px;
        cursor: pointer;
        font-size: 16px;
    `;
    
    document.body.appendChild(menuButton);
    
    // Toggle sidebar on mobile
    menuButton.addEventListener('click', function() {
        sidebar.classList.toggle('open');
    });
    
    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            if (!sidebar.contains(e.target) && !menuButton.contains(e.target)) {
                sidebar.classList.remove('open');
            }
        }
    });
    
    // Show/hide menu button based on screen size
    function checkScreenSize() {
        if (window.innerWidth <= 768) {
            menuButton.style.display = 'block';
        } else {
            menuButton.style.display = 'none';
            sidebar.classList.remove('open');
        }
    }
    
    window.addEventListener('resize', checkScreenSize);
    checkScreenSize();
}

// Date selector functionality
function initDateSelector() {
    const dateSelector = document.querySelector('.date-selector');
    const dateOptions = [
        'Last 7 days',
        'Last 30 days',
        'Last 90 days',
        'Last 6 months',
        'Last year',
        'Custom range'
    ];
    
    let currentOption = 1; // Default to "Last 30 days"
    
    dateSelector.addEventListener('click', function() {
        // Create dropdown if it doesn't exist
        let dropdown = document.querySelector('.date-dropdown');
        if (!dropdown) {
            dropdown = document.createElement('div');
            dropdown.className = 'date-dropdown';
            dropdown.style.cssText = `
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                background: white;
                border: 1px solid var(--border-color);
                border-radius: 6px;
                box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
                z-index: 100;
                margin-top: 4px;
            `;
            
            dateOptions.forEach((option, index) => {
                const item = document.createElement('div');
                item.className = 'date-option';
                item.textContent = option;
                item.style.cssText = `
                    padding: 12px 16px;
                    cursor: pointer;
                    border-bottom: 1px solid var(--border-color);
                `;
                if (index === dateOptions.length - 1) {
                    item.style.borderBottom = 'none';
                }
                
                item.addEventListener('click', function(e) {
                    e.stopPropagation();
                    dateSelector.querySelector('span').textContent = option;
                    currentOption = index;
                    dropdown.remove();
                    updateMetrics();
                    
                    // Notify Performance Intelligence Widget of date change
                    if (window.performanceWidget) {
                        window.performanceWidget.updateDateRange(option);
                    }
                });
                
                item.addEventListener('mouseenter', function() {
                    item.style.background = 'var(--accent-color)';
                });
                
                item.addEventListener('mouseleave', function() {
                    item.style.background = 'transparent';
                });
                
                dropdown.appendChild(item);
            });
            
            dateSelector.style.position = 'relative';
            dateSelector.appendChild(dropdown);
        } else {
            dropdown.remove();
        }
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        const dropdown = document.querySelector('.date-dropdown');
        if (dropdown && !dateSelector.contains(e.target)) {
            dropdown.remove();
        }
    });
}

// Search functionality
function initSearchFunctionality() {
    const searchInput = document.querySelector('.search-input');
    
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase();
        
        // Simple search simulation - you would integrate with actual search API
        if (searchTerm.length > 2) {
            // Show search suggestions or results
            console.log('Searching for:', searchTerm);
        }
    });
    
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            // Perform search
            console.log('Search submitted:', this.value);
        }
    });
}

// Initialize tooltips
function initTooltips() {
    const infoIcons = document.querySelectorAll('.fa-info-circle');
    
    infoIcons.forEach(icon => {
        icon.addEventListener('mouseenter', function() {
            showTooltip(this, getTooltipText(this));
        });
        
        icon.addEventListener('mouseleave', function() {
            hideTooltip();
        });
    });
}

function getTooltipText(element) {
    const section = element.closest('section');
    if (section.classList.contains('email-performance')) {
        return 'Track how your email campaigns are performing compared to your previous period.';
    } else if (section.classList.contains('audience-section')) {
        return 'Monitor your subscriber growth and engagement metrics.';
    } else if (section.classList.contains('recent-campaigns')) {
        return 'View the performance of your most recent email campaigns.';
    }
    return 'Additional information about this section.';
}

function showTooltip(element, text) {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = text;
    tooltip.style.cssText = `
        position: absolute;
        background: var(--text-primary);
        color: white;
        padding: 8px 12px;
        border-radius: 4px;
        font-size: 12px;
        max-width: 200px;
        z-index: 1000;
        pointer-events: none;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
    `;
    
    document.body.appendChild(tooltip);
    
    const rect = element.getBoundingClientRect();
    tooltip.style.left = rect.right + 8 + 'px';
    tooltip.style.top = rect.top - tooltip.offsetHeight / 2 + rect.height / 2 + 'px';
    
    // Adjust position if tooltip goes off screen
    if (tooltip.offsetLeft + tooltip.offsetWidth > window.innerWidth) {
        tooltip.style.left = rect.left - tooltip.offsetWidth - 8 + 'px';
    }
}

function hideTooltip() {
    const tooltip = document.querySelector('.tooltip');
    if (tooltip) {
        tooltip.remove();
    }
}

// Initialize animations
function initAnimations() {
    // Animate metric values on page load
    animateMetrics();
    
    // Add hover effects to nav items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active class from all items
            navItems.forEach(nav => nav.classList.remove('active'));
            // Add active class to clicked item
            this.classList.add('active');
        });
    });
    
    // Add animation to cards on scroll
    observeElements();
}

function animateMetrics() {
    const metricValues = document.querySelectorAll('.metric-value, .stat-value');
    
    metricValues.forEach(element => {
        const finalValue = element.textContent;
        element.textContent = '0';
        
        setTimeout(() => {
            element.style.transition = 'all 0.8s ease-out';
            element.textContent = finalValue;
        }, 500);
    });
}

function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    // Observe all cards
    const cards = document.querySelectorAll('.audience-section, .whats-new, .recent-campaigns, .recommended');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
        observer.observe(card);
    });
}

// Update metrics based on date range
function updateMetrics() {
    // Simulate different metrics based on selected date range
    const mockData = {
        0: { // Last 7 days
            clickRate: '2.1%',
            openRate: '18.5%',
            clicksPerOpen: '11.4%',
            unsubscribed: '3'
        },
        1: { // Last 30 days
            clickRate: '0%',
            openRate: '0%',
            clicksPerOpen: '0%',
            unsubscribed: '0'
        },
        2: { // Last 90 days
            clickRate: '3.2%',
            openRate: '22.1%',
            clicksPerOpen: '14.5%',
            unsubscribed: '12'
        }
    };
    
    const currentData = mockData[1]; // Default to 30 days data
    if (currentData) {
        const metricCards = document.querySelectorAll('.metric-card');
        metricCards[0].querySelector('.metric-value').textContent = currentData.clickRate;
        metricCards[1].querySelector('.metric-value').textContent = currentData.openRate;
        metricCards[2].querySelector('.metric-value').textContent = currentData.clicksPerOpen;
        metricCards[3].querySelector('.metric-value').textContent = currentData.unsubscribed;
    }
}

// Campaign actions
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('fa-ellipsis-h')) {
        const actions = ['View report', 'Duplicate', 'Edit', 'Delete'];
        showContextMenu(e, actions);
    }
});

function showContextMenu(event, actions) {
    // Remove existing menu
    const existingMenu = document.querySelector('.context-menu');
    if (existingMenu) existingMenu.remove();
    
    const menu = document.createElement('div');
    menu.className = 'context-menu';
    menu.style.cssText = `
        position: fixed;
        background: white;
        border: 1px solid var(--border-color);
        border-radius: 6px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        min-width: 120px;
    `;
    
    actions.forEach((action, index) => {
        const item = document.createElement('div');
        item.textContent = action;
        item.style.cssText = `
            padding: 8px 12px;
            cursor: pointer;
            font-size: 14px;
            border-bottom: ${index < actions.length - 1 ? '1px solid var(--border-color)' : 'none'};
        `;
        
        item.addEventListener('mouseenter', function() {
            this.style.background = 'var(--accent-color)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.background = 'transparent';
        });
        
        item.addEventListener('click', function() {
            console.log('Action clicked:', action);
            menu.remove();
        });
        
        menu.appendChild(item);
    });
    
    document.body.appendChild(menu);
    
    // Position menu
    menu.style.left = event.pageX + 'px';
    menu.style.top = event.pageY + 'px';
    
    // Close menu when clicking outside
    setTimeout(() => {
        document.addEventListener('click', function closeMenu(e) {
            if (!menu.contains(e.target)) {
                menu.remove();
                document.removeEventListener('click', closeMenu);
            }
        });
    }, 0);
}