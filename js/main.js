// ============================================
// Main JavaScript for Capstone Portfolio
// ============================================

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    initializePortfolio();
});

// Main initialization function
function initializePortfolio() {
    console.log('Portfolio initialized');
    
    // Initialize components
    initBackToTop();
    initNavigation();
    initSmoothScroll();
    initPDFViewer();
    fixHTMLStructure();
    updateCopyrightYear();
}

// ============================================
// Back to Top Button
// ============================================
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    
    if (!backToTop) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });
}

// ============================================
// Navigation Active State
// ============================================
function initNavigation() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (sections.length === 0 || navLinks.length === 0) return;
    
    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href').substring(1);
            if (href === current) {
                link.classList.add('active');
            }
        });
    });
}

// ============================================
// Smooth Scrolling
// ============================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
                
                // Update active nav link
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });
}

// ============================================
// PDF Viewer Functionality
// ============================================
function initPDFViewer() {
    // Already handled by inline onclick events
    // This function is for any additional PDF initialization
    console.log('PDF viewer initialized');
}

// Main PDF display function (called from HTML onclick)
function showPDF(pdfPath, title) {
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'pdf-modal active';
    modal.innerHTML = `
        <div class="pdf-modal-content">
            <div class="pdf-modal-header">
                <h3 class="modal-title">${title}</h3>
                <div class="pdf-controls">
                    <button class="pdf-control-btn" onclick="zoomIn()" title="Zoom In">
                        <i class="fas fa-search-plus"></i>
                    </button>
                    <button class="pdf-control-btn" onclick="zoomOut()" title="Zoom Out">
                        <i class="fas fa-search-minus"></i>
                    </button>
                    <button class="close-modal" title="Close">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
            </div>
            <div class="pdf-modal-body">
                <div class="pdf-loading" id="loading">
                    <i class="fas fa-spinner"></i>
                    <p>Loading PDF...</p>
                </div>
                <iframe src="${pdfPath}" 
                        class="google-viewer"
                        onload="hidePDFLoading()"
                        style="display:none;"></iframe>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden'; // Prevent scrolling
    
    // Show iframe after a short delay
    setTimeout(() => {
        const iframe = modal.querySelector('iframe');
        if (iframe) {
            iframe.style.display = 'block';
        }
    }, 300);
    
    // Add event listeners for closing
    setupPDFModalEvents(modal);
}

// Hide PDF loading spinner
function hidePDFLoading() {
    const loadingElement = document.getElementById('loading');
    if (loadingElement) {
        loadingElement.style.display = 'none';
    }
}

// Set up modal event listeners
function setupPDFModalEvents(modal) {
    // Close button
    const closeBtn = modal.querySelector('.close-modal');
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            closePDFModal(modal);
        });
    }
    
    // Escape key
    document.addEventListener('keydown', function closeOnEscape(e) {
        if (e.key === 'Escape') {
            closePDFModal(modal);
            document.removeEventListener('keydown', closeOnEscape);
        }
    });
    
    // Click outside modal
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closePDFModal(modal);
        }
    });
}

// Close PDF modal
function closePDFModal(modal) {
    if (modal) {
        modal.remove();
        document.body.style.overflow = 'auto';
    }
}

// Zoom functions
function zoomIn() {
    const iframe = document.querySelector('.pdf-modal.active iframe');
    if (iframe) {
        const currentZoom = iframe.style.zoom || '1';
        iframe.style.zoom = (parseFloat(currentZoom) + 0.1).toString();
    }
}

function zoomOut() {
    const iframe = document.querySelector('.pdf-modal.active iframe');
    if (iframe) {
        const currentZoom = iframe.style.zoom || '1';
        if (parseFloat(currentZoom) > 0.2) {
            iframe.style.zoom = (parseFloat(currentZoom) - 0.1).toString();
        }
    }
}

// ============================================
// Alternative: Google Docs Viewer
// ============================================
function showPDFWithGoogleViewer(pdfPath, title) {
    // Get full URL to PDF
    const fullPath = window.location.origin + '/' + pdfPath;
    const encodedPath = encodeURIComponent(fullPath);
    const googleViewerUrl = `https://docs.google.com/viewer?url=${encodedPath}&embedded=true`;
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'pdf-modal active';
    modal.innerHTML = `
        <div class="pdf-modal-content">
            <div class="pdf-modal-header">
                <h3 class="modal-title">${title} (Google Viewer)</h3>
                <button class="close-modal">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="pdf-modal-body">
                <iframe src="${googleViewerUrl}" class="google-viewer"></iframe>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    
    setupPDFModalEvents(modal);
}

// ============================================
// Utility Functions
// ============================================
function fixHTMLStructure() {
    // Clean up any malformed HTML
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const nestedSections = section.querySelectorAll('section');
        nestedSections.forEach(nested => {
            if (nested.parentNode === section) {
                nested.parentNode.removeChild(nested);
            }
        });
    });
}

function updateCopyrightYear() {
    const yearElements = document.querySelectorAll('.footer-bottom p');
    const currentYear = new Date().getFullYear();
    
    yearElements.forEach(element => {
        element.innerHTML = element.innerHTML.replace('2026', currentYear);
    });
}

// ============================================
// File Download Tracking (Optional)
// ============================================
function trackFileDownload(fileName) {
    console.log(`File downloaded: ${fileName}`);
    // In a real application, you might want to send this to analytics
    // Example: sendToAnalytics('download', fileName);
}

// ============================================
// Video Play Tracking (Optional)
// ============================================
function trackVideoPlay(videoId) {
    console.log(`Video played: ${videoId}`);
    // Example: sendToAnalytics('video_play', videoId);
}

// ============================================
// Initialize when page loads
// ============================================
window.addEventListener('load', function() {
    // Add any onload functionality here
    console.log('Page fully loaded');
    
    // Check if all PDF buttons are working
    const pdfButtons = document.querySelectorAll('.view-btn');
    console.log(`Found ${pdfButtons.length} PDF view buttons`);
});
// Mobile Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navList = document.getElementById('navList');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTop = document.getElementById('backToTop');
    
    // Toggle mobile menu
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            navList.classList.toggle('active');
            const icon = this.querySelector('i');
            if (icon.classList.contains('fa-bars')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
    
    // Close menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navList.classList.remove('active');
            if (mobileMenuBtn) {
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (navList.classList.contains('active') && 
            !navList.contains(e.target) && 
            !mobileMenuBtn.contains(e.target)) {
            navList.classList.remove('active');
            if (mobileMenuBtn) {
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && navList.classList.contains('active')) {
            navList.classList.remove('active');
            if (mobileMenuBtn) {
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    });
    
    // Close menu on window resize (if resized to desktop)
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768 && navList.classList.contains('active')) {
            navList.classList.remove('active');
            if (mobileMenuBtn) {
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        }
    });
    
    // Back to top button visibility
    window.addEventListener('scroll', function() {
        if (backToTop) {
            if (window.scrollY > 300) {
                backToTop.classList.add('visible');
            } else {
                backToTop.classList.remove('visible');
            }
        }
        
        // Highlight active navigation link
        const sections = document.querySelectorAll('section[id]');
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
    
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });
});