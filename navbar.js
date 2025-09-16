// Navbar Component Manager
class NavbarComponent {
    constructor() {
        this.currentPage = this.getCurrentPage();
        this.init();
    }

    // Get current page from URL
    getCurrentPage() {
        const path = window.location.pathname;
        const filename = path.split('/').pop();
        
        if (filename === 'index.html' || filename === '') {
            return 'dashboard';
        } else if (filename === 'profile.html') {
            return 'profile';
        }
        return 'dashboard'; // default
    }

    // Initialize navbar
    async init() {
        await this.loadNavbar();
        this.setupEventListeners();
        this.setActiveNavigation();
    }

    // Load navbar HTML
    async loadNavbar() {
        try {
            const response = await fetch('navbar.html');
            const navbarHTML = await response.text();
            
            // Insert navbar at the beginning of body
            document.body.insertAdjacentHTML('afterbegin', navbarHTML);
        } catch (error) {
            console.error('Error loading navbar:', error);
        }
    }

    // Set active navigation based on current page
    setActiveNavigation() {
        // Remove active class from all nav links
        document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
            link.classList.remove('active');
        });

        // Add active class to current page links
        document.querySelectorAll(`[data-page="${this.currentPage}"]`).forEach(link => {
            link.classList.add('active');
        });
    }

    // Setup event listeners
    setupEventListeners() {
        const menuToggle = document.getElementById('menuToggle');
        const mobileNav = document.getElementById('mobileNav');
        const mobileOverlay = document.getElementById('mobileOverlay');

        // Mobile menu toggle
        if (menuToggle) {
            menuToggle.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.toggleMobileMenu();
            });
        }

        // Close mobile menu when clicking overlay
        if (mobileOverlay) {
            mobileOverlay.addEventListener('click', () => {
                this.closeMobileMenu();
            });
        }

        // Close mobile menu when clicking nav links
        const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                // Don't prevent default for navigation links
                this.closeMobileMenu();
            });
        });

        // Close mobile menu on window resize if screen becomes large
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                this.closeMobileMenu();
            }
        });

        // Close mobile menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && mobileNav && mobileNav.classList.contains('active')) {
                this.closeMobileMenu();
            }
        });
    }

    // Mobile menu functions
    toggleMobileMenu() {
        const mobileNav = document.getElementById('mobileNav');
        if (!mobileNav) return;

        const isActive = mobileNav.classList.contains('active');
        if (isActive) {
            this.closeMobileMenu();
        } else {
            this.openMobileMenu();
        }
    }

    openMobileMenu() {
        const mobileNav = document.getElementById('mobileNav');
        const mobileOverlay = document.getElementById('mobileOverlay');
        const menuToggle = document.getElementById('menuToggle');

        if (!mobileNav || !mobileOverlay) return;

        mobileNav.classList.add('active');
        mobileOverlay.classList.add('active');
        document.body.classList.add('mobile-nav-open');

        // Update hamburger icon to X
        if (menuToggle) {
            const menuIcon = menuToggle.querySelector('i');
            if (menuIcon) {
                menuIcon.classList.remove('fa-bars');
                menuIcon.classList.add('fa-times');
            }
        }
    }

    closeMobileMenu() {
        const mobileNav = document.getElementById('mobileNav');
        const mobileOverlay = document.getElementById('mobileOverlay');
        const menuToggle = document.getElementById('menuToggle');

        if (!mobileNav || !mobileOverlay) return;

        mobileNav.classList.remove('active');
        mobileOverlay.classList.remove('active');
        document.body.classList.remove('mobile-nav-open');

        // Update X icon back to hamburger
        if (menuToggle) {
            const menuIcon = menuToggle.querySelector('i');
            if (menuIcon) {
                menuIcon.classList.remove('fa-times');
                menuIcon.classList.add('fa-bars');
            }
        }
    }
}

// Initialize navbar when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new NavbarComponent();
});

// Export for use in other scripts
window.NavbarComponent = NavbarComponent;