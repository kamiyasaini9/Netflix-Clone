// ==================== CAROUSEL FUNCTIONALITY ====================
class Carousel {
    constructor() {
        this.carouselWrappers = document.querySelectorAll('.carousel-wrapper');
        this.initializeCarousels();
    }

    initializeCarousels() {
        this.carouselWrappers.forEach((wrapper) => {
            const prevBtn = wrapper.closest('.carousel').querySelector('.carousel-btn-prev');
            const nextBtn = wrapper.closest('.carousel').querySelector('.carousel-btn-next');
            const items = wrapper.querySelectorAll('.carousel-item');

            if (prevBtn && nextBtn && items.length > 0) {
                const itemWidth = items[0].offsetWidth + 15; // 15px gap
                let scrollPosition = 0;

                nextBtn.addEventListener('click', () => {
                    const maxScroll = (items.length - 4) * itemWidth;
                    scrollPosition = Math.min(scrollPosition + itemWidth * 3, maxScroll);
                    wrapper.style.transform = `translateX(-${scrollPosition}px)`;
                });

                prevBtn.addEventListener('click', () => {
                    scrollPosition = Math.max(scrollPosition - itemWidth * 3, 0);
                    wrapper.style.transform = `translateX(-${scrollPosition}px)`;
                });
            }
        });
    }
}

// ==================== NAVIGATION FUNCTIONALITY ====================
class Navigation {
    constructor() {
        this.navLinks = document.querySelectorAll('.nav-link');
        this.initializeNavigation();
    }

    initializeNavigation() {
        this.navLinks.forEach((link) => {
            link.addEventListener('click', (e) => {
                e.preventDefault();

                // Remove active class from all links
                this.navLinks.forEach(l => l.classList.remove('active'));

                // Add active class to clicked link
                link.classList.add('active');

                // Scroll to section
                const href = link.getAttribute('href');
                const section = document.querySelector(href);
                if (section) {
                    section.scrollIntoView({ behavior: 'smooth' });
                }
            });
        });
    }
}

// ==================== SEARCH FUNCTIONALITY ====================
class Search {
    constructor() {
        this.searchInput = document.querySelector('.search-input');
        this.gridCards = document.querySelectorAll('.grid-card');
        this.initializeSearch();
    }

    initializeSearch() {
        this.searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();

            this.gridCards.forEach((card) => {
                const title = card.querySelector('.card-info h3').textContent.toLowerCase();
                const category = card.querySelector('.card-info p').textContent.toLowerCase();

                if (title.includes(query) || category.includes(query) || query === '') {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }
}

// ==================== PLAY BUTTON FUNCTIONALITY ====================
class VideoPlayer {
    constructor() {
        this.playButtons = document.querySelectorAll('.play-btn');
        this.heroPlayBtn = document.querySelector('.btn-primary');
        this.initializePlayer();
    }

    initializePlayer() {
        this.playButtons.forEach((btn) => {
            btn.addEventListener('click', () => {
                this.showPlayer(btn.closest('.grid-card'));
            });
        });

        if (this.heroPlayBtn) {
            this.heroPlayBtn.addEventListener('click', () => {
                this.showPlayer(null);
            });
        }
    }

    showPlayer(card) {
        let title = 'Your Featured Content';
        let genre = 'Documentary';

        if (card) {
            const titleEl = card.querySelector('.card-info h3');
            const genreEl = card.querySelector('.card-info p');
            title = titleEl ? titleEl.textContent : title;
            genre = genreEl ? genreEl.textContent : genre;
        }

        // Create and show modal
        const modal = document.createElement('div');
        modal.className = 'video-modal';
        modal.innerHTML = `
            <div class="video-container">
                <button class="close-btn">&times;</button>
                <div class="video-placeholder">
                    <div class="play-icon">▶</div>
                    <p>Now Playing: ${title}</p>
                    <small>${genre}</small>
                </div>
            </div>
        `;
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: rgba(0, 0, 0, 0.95);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 2000;
            animation: fadeIn 0.3s ease;
        `;

        const videoContainer = modal.querySelector('.video-container');
        videoContainer.style.cssText = `
            position: relative;
            width: 90%;
            max-width: 800px;
        `;

        const videoPlaceholder = modal.querySelector('.video-placeholder');
        videoPlaceholder.style.cssText = `
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            width: 100%;
            height: 400px;
            border-radius: 8px;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            color: white;
            gap: 10px;
            font-size: 18px;
        `;

        const playIcon = modal.querySelector('.play-icon');
        playIcon.style.cssText = `
            font-size: 60px;
            margin-bottom: 10px;
            opacity: 0.8;
        `;

        const closeBtn = modal.querySelector('.close-btn');
        closeBtn.style.cssText = `
            position: absolute;
            top: 10px;
            right: 10px;
            background-color: rgba(229, 9, 20, 0.8);
            border: none;
            color: white;
            font-size: 36px;
            padding: 0 10px;
            cursor: pointer;
            border-radius: 4px;
            z-index: 2001;
        `;

        closeBtn.addEventListener('click', () => {
            modal.remove();
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });

        document.body.appendChild(modal);
    }
}

// ==================== HOVER EFFECTS ====================
class HoverEffects {
    constructor() {
        this.gridCards = document.querySelectorAll('.grid-card');
        this.contentCards = document.querySelectorAll('.content-card');
        this.initializeHoverEffects();
    }

    initializeHoverEffects() {
        this.gridCards.forEach((card) => {
            card.addEventListener('mouseenter', () => {
                this.scaleCard(card);
            });
            card.addEventListener('mouseleave', () => {
                this.resetCard(card);
            });
        });

        this.contentCards.forEach((card) => {
            card.addEventListener('mouseenter', () => {
                this.scaleCard(card);
            });
            card.addEventListener('mouseleave', () => {
                this.resetCard(card);
            });
        });
    }

    scaleCard(card) {
        card.style.transform = 'scale(1.08)';
        card.style.zIndex = '100';
    }

    resetCard(card) {
        card.style.transform = 'scale(1)';
        card.style.zIndex = '1';
    }
}

// ==================== SCROLL EFFECTS ====================
class ScrollEffects {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.initializeScrollEffects();
    }

    initializeScrollEffects() {
        let lastScrollPosition = 0;

        window.addEventListener('scroll', () => {
            const currentScrollPosition = window.scrollY;

            // Hide navbar on scroll down, show on scroll up
            if (currentScrollPosition > lastScrollPosition && currentScrollPosition > 100) {
                this.navbar.style.opacity = '0.7';
            } else {
                this.navbar.style.opacity = '1';
            }

            lastScrollPosition = currentScrollPosition;

            // Add shadow to navbar when scrolled
            if (currentScrollPosition > 50) {
                this.navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.5)';
            } else {
                this.navbar.style.boxShadow = 'none';
            }
        });
    }
}

// ==================== PROFILE BUTTON ====================
class Profile {
    constructor() {
        this.profileBtn = document.querySelector('.profile-btn');
        this.initializeProfile();
    }

    initializeProfile() {
        if (this.profileBtn) {
            this.profileBtn.addEventListener('click', () => {
                this.showProfileMenu();
            });
        }
    }

    showProfileMenu() {
        const menu = document.createElement('div');
        menu.className = 'profile-menu';
        menu.innerHTML = `
            <div class="menu-header">Profile</div>
            <a href="#">Account Settings</a>
            <a href="#">My List</a>
            <a href="#">Watched History</a>
            <hr>
            <a href="#">Sign Out</a>
        `;
        menu.style.cssText = `
            position: fixed;
            top: 60px;
            right: 50px;
            background-color: #221f1f;
            border: 1px solid #E50914;
            border-radius: 4px;
            min-width: 200px;
            box-shadow: 0 8px 16px rgba(0, 0, 0, 0.8);
            z-index: 2000;
            animation: slideDown 0.3s ease;
        `;

        const style = document.createElement('style');
        style.textContent = `
            .profile-menu a {
                display: block;
                padding: 12px 20px;
                color: white;
                text-decoration: none;
                border-bottom: 1px solid #333;
                transition: background-color 0.2s ease;
                font-size: 14px;
            }
            .profile-menu a:last-of-type {
                border-bottom: none;
            }
            .profile-menu a:hover {
                background-color: #E50914;
            }
            .menu-header {
                padding: 12px 20px;
                font-weight: 600;
                border-bottom: 1px solid #333;
                color: #E50914;
            }
            .profile-menu hr {
                border: none;
                border-top: 1px solid #333;
                margin: 0;
            }
            @keyframes slideDown {
                from {
                    opacity: 0;
                    transform: translateY(-10px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        `;
        document.head.appendChild(style);

        document.body.appendChild(menu);

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.profile-btn') && !e.target.closest('.profile-menu')) {
                menu.remove();
                style.remove();
            }
        }, { once: true });
    }
}

// ==================== INFINITE SCROLL ====================
class InfiniteScroll {
    constructor() {
        this.contentSections = document.querySelectorAll('.content-section');
        this.initializeInfiniteScroll();
    }

    initializeInfiniteScroll() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    // Add fade-in animation
                    entry.target.style.animation = 'fadeIn 0.6s ease';
                }
            });
        }, { threshold: 0.1 });

        this.contentSections.forEach((section) => {
            observer.observe(section);
        });
    }
}

// ==================== ANIMATIONS ====================
const addAnimationStyles = () => {
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
    `;
    document.head.appendChild(style);
};

// ==================== INITIALIZE ALL ====================
document.addEventListener('DOMContentLoaded', () => {
    addAnimationStyles();
    new Carousel();
    new Navigation();
    new Search();
    new VideoPlayer();
    new HoverEffects();
    new ScrollEffects();
    new Profile();
    new InfiniteScroll();

    console.log('Netflix Clone Initialized ✓');
});

// ==================== UTILITY FUNCTIONS ====================
function showNotification(message, duration = 3000) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: #E50914;
        color: white;
        padding: 15px 25px;
        border-radius: 4px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
        z-index: 3000;
        animation: slideUp 0.3s ease;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideDown 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, duration);
}

// Add animation styles for notifications
const notificationStyle = document.createElement('style');
notificationStyle.textContent = `
    @keyframes slideUp {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes slideDown {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(10px);
        }
    }
`;
document.head.appendChild(notificationStyle);
