// General script for all pages

let slideIndex = 1;
let slideTimer;

document.addEventListener('DOMContentLoaded', () => {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Initialize slideshow on home page
    if (document.querySelector('.slideshow-container')) {
        showSlides(slideIndex);
        startSlideshow();
        initializeSocialEmbeds();
    }

    // Load featured products on home page
    if (document.getElementById('featured-products')) {
        displayProducts(getFeaturedProducts(), 'featured-products');
    }

    // Load all products on shop page
    if (document.getElementById('products-grid')) {
        // Check URL for category parameter
        const urlParams = new URLSearchParams(window.location.search);
        const categoryFromUrl = urlParams.get('category');
        
        let initialProducts = products;
        if (categoryFromUrl) {
            initialProducts = filterProductsByCategory(categoryFromUrl);
        }
        
        displayProducts(initialProducts, 'products-grid');

        // Category filtering
        const categoryButtons = document.querySelectorAll('.category-btn');
        categoryButtons.forEach(btn => {
            // Set active button based on URL parameter
            if (categoryFromUrl && btn.dataset.category === 'all' && !categoryFromUrl) {
                btn.classList.add('active');
            } else if (categoryFromUrl && btn.dataset.category === categoryFromUrl) {
                btn.classList.add('active');
            } else if (!categoryFromUrl && btn.dataset.category === 'all') {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
            
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                categoryButtons.forEach(b => b.classList.remove('active'));
                // Add active class to clicked button
                btn.classList.add('active');

                const category = btn.dataset.category;
                const filteredProducts = filterProductsByCategory(category);
                displayProducts(filteredProducts, 'products-grid');
                
                // Update URL
                if (category === 'all') {
                    window.history.pushState({}, '', 'shop.html');
                } else {
                    window.history.pushState({}, '', `shop.html?category=${category}`);
                }
            });
        });

        // Search functionality
        const searchInput = document.getElementById('search-input');
        const searchBtn = document.getElementById('search-btn');

        if (searchInput && searchBtn) {
            searchBtn.addEventListener('click', () => {
                const query = searchInput.value.trim();
                if (query) {
                    const searchResults = searchProducts(query);
                    displayProducts(searchResults, 'products-grid');
                } else {
                    displayProducts(products, 'products-grid');
                }
            });

            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    searchBtn.click();
                }
            });
        }
    }

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add fade-in animation to sections on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });

    // Lazy load images
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
});

// Slideshow Functions
function showSlides(n) {
    const slides = document.getElementsByClassName('slide');
    const dots = document.getElementsByClassName('dot');
    
    if (slides.length === 0) return;
    
    if (n > slides.length) {
        slideIndex = 1;
    }
    if (n < 1) {
        slideIndex = slides.length;
    }
    
    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove('fade');
    }
    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.remove('active');
    }
    
    if (slides[slideIndex - 1]) {
        slides[slideIndex - 1].classList.add('fade');
    }
    if (dots[slideIndex - 1]) {
        dots[slideIndex - 1].classList.add('active');
    }
}

function changeSlide(n) {
    clearTimeout(slideTimer);
    showSlides(slideIndex += n);
    startSlideshow();
}

function currentSlide(n) {
    clearTimeout(slideTimer);
    showSlides(slideIndex = n);
    startSlideshow();
}

function startSlideshow() {
    slideTimer = setTimeout(() => {
        slideIndex++;
        showSlides(slideIndex);
        startSlideshow();
    }, 10000); // Change slide every 10 seconds
}

// Social Media Embed Functions
function initializeSocialEmbeds() {
    const embeds = document.querySelectorAll('.social-embed');
    
    embeds.forEach(embed => {
        const platform = embed.dataset.platform;
        const url = embed.dataset.url;
        
        if (platform && url) {
            generateEmbed(embed, platform, url);
        }
    });
}

function generateEmbed(container, platform, url) {
    let embedHTML = '';
    
    switch(platform.toLowerCase()) {
        case 'tiktok':
            embedHTML = `<iframe src="https://www.tiktok.com/embed/${url}" width="100%" height="500" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
            break;
            
        case 'instagram':
            // For Instagram, we need the full post URL
            const fullUrl = url.startsWith('http') ? url : `https://www.instagram.com/p/${url}/`;
            embedHTML = `
                <blockquote class="instagram-media" data-instgrm-permalink="${fullUrl}" data-instgrm-version="14" style="max-width:100%; width:100%; height:500px;">
                    <div style="padding:16px;">
                        <a href="${fullUrl}" target="_blank">View this post on Instagram</a>
                    </div>
                </blockquote>
                <script async src="https://www.instagram.com/embed.js"></script>
            `;
            break;
            
        case 'youtube':
            // For YouTube, URL should be the video ID
            embedHTML = `<iframe width="100%" height="500" src="https://www.youtube.com/embed/${url}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
            break;
            
        default:
            embedHTML = `<p>Unsupported platform: ${platform}</p>`;
    }
    
    container.innerHTML = embedHTML;
}

// Function to handle URL parameters for category filtering
function getUrlParameter(name) {
    name = name.replace(/[\[]/, '\\[').replace(/[\]]/, '\\]');
    const regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
    const results = regex.exec(location.search);
    return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
}

// Apply category filter from URL on shop page
if (window.location.pathname.includes('shop.html')) {
    const category = getUrlParameter('category');
    if (category) {
        // Wait for DOM to load then filter
        document.addEventListener('DOMContentLoaded', () => {
            setTimeout(() => {
                const categoryBtn = document.querySelector(`.category-btn[data-category="${category}"]`);
                if (categoryBtn) {
                    categoryBtn.click();
                }
            }, 100);
        });
    }
}