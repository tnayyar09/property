// ============================
// PRELOADER
// ============================
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 1500);
    }
});

// ============================
// NAVBAR SCROLL EFFECT
// ============================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (navbar) {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            // Only remove scrolled class on homepage
            if (document.querySelector('.hero')) {
                navbar.classList.remove('scrolled');
            }
        }
    }
});

// ============================
// HAMBURGER MENU
// ============================
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close menu when clicking a link
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
}

// ============================
// HERO SLIDER
// ============================
const heroSlides = document.querySelectorAll('.hero-slide');
const heroDots = document.querySelectorAll('.dot');
let currentSlide = 0;
let slideInterval;

function changeSlide(index) {
    heroSlides.forEach(slide => slide.classList.remove('active'));
    heroDots.forEach(dot => dot.classList.remove('active'));
    
    currentSlide = index;
    if (currentSlide >= heroSlides.length) currentSlide = 0;
    if (currentSlide < 0) currentSlide = heroSlides.length - 1;
    
    heroSlides[currentSlide].classList.add('active');
    heroDots[currentSlide].classList.add('active');
}

function startSlider() {
    slideInterval = setInterval(() => {
        changeSlide(currentSlide + 1);
    }, 5000);
}

if (heroSlides.length > 0) {
    startSlider();
    
    heroDots.forEach(dot => {
        dot.addEventListener('click', () => {
            clearInterval(slideInterval);
            changeSlide(parseInt(dot.dataset.slide));
            startSlider();
        });
    });
}

// ============================
// SEARCH TABS
// ============================
const searchTabs = document.querySelectorAll('.search-tab');
searchTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        searchTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
    });
});

// ============================
// STATS COUNTER ANIMATION
// ============================
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    counters.forEach(counter => {
        if (counter.classList.contains('counted')) return;
        
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
                counter.classList.add('counted');
            }
        };
        
        updateCounter();
    });
}

// Intersection Observer for stats
const statsSection = document.querySelector('.stats-section');
if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                statsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    statsObserver.observe(statsSection);
}

// ============================
// SCROLL ANIMATIONS
// ============================
const animateElements = document.querySelectorAll('.project-card, .why-card, .type-card, .team-card, .award-card, .vm-card, .contact-card');

const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('animate');
            }, index * 100);
            scrollObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });

animateElements.forEach(el => scrollObserver.observe(el));

// ============================
// TESTIMONIALS SLIDER
// ============================
const testimonialCards = document.querySelectorAll('.testimonial-card');
const tDots = document.querySelectorAll('.t-dot');
let currentTestimonial = 0;
let testimonialInterval;

function changeTestimonial(index) {
    testimonialCards.forEach(card => card.classList.remove('active'));
    tDots.forEach(dot => dot.classList.remove('active'));
    
    currentTestimonial = index;
    if (currentTestimonial >= testimonialCards.length) currentTestimonial = 0;
    if (currentTestimonial < 0) currentTestimonial = testimonialCards.length - 1;
    
    testimonialCards[currentTestimonial].classList.add('active');
    tDots[currentTestimonial].classList.add('active');
}

function startTestimonialSlider() {
    testimonialInterval = setInterval(() => {
        changeTestimonial(currentTestimonial + 1);
    }, 4000);
}

if (testimonialCards.length > 0) {
    startTestimonialSlider();
    
    tDots.forEach(dot => {
        dot.addEventListener('click', () => {
            clearInterval(testimonialInterval);
            changeTestimonial(parseInt(dot.dataset.slide));
            startTestimonialSlider();
        });
    });
}

// ============================
// ENQUIRY MODAL (LIGHTBOX)
// ============================
const enquiryModal = document.getElementById('enquiryModal');
const modalClose = document.getElementById('modalClose');
const modalProjectName = document.getElementById('modalProjectName');
const modalProjectPrice = document.getElementById('modalProjectPrice');
const enquiryForm = document.getElementById('enquiryForm');

// Open modal from any enquiry button
document.addEventListener('click', (e) => {
    const btn = e.target.closest('.enquiry-btn, .enquiry-btn-sm');
    if (btn && enquiryModal) {
        const projectName = btn.getAttribute('data-project');
        const projectPrice = btn.getAttribute('data-price');
        
        if (modalProjectName) modalProjectName.textContent = projectName;
        if (modalProjectPrice) modalProjectPrice.textContent = projectPrice;
        
        enquiryModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
});

// Close modal
if (modalClose) {
    modalClose.addEventListener('click', () => {
        enquiryModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
}

// Close modal on overlay click
if (enquiryModal) {
    enquiryModal.addEventListener('click', (e) => {
        if (e.target === enquiryModal) {
            enquiryModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

// ============================
// FORM SUBMISSION TO WHATSAPP
// ============================
const WHATSAPP_NUMBER = '919876543210'; // Change this to your WhatsApp number

if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const formData = new FormData(enquiryForm);
        const name = formData.get('name');
        const phone = formData.get('phone');
        const email = formData.get('email');
        const message = formData.get('message') || 'Please share details';
        const projectName = modalProjectName ? modalProjectName.textContent : 'General Inquiry';
        const projectPrice = modalProjectPrice ? modalProjectPrice.textContent : '';
        
        // Validate
        if (!name || !phone || !email) {
            alert('Please fill all required fields!');
            return;
        }
        
        if (!/^[0-9]{10}$/.test(phone)) {
            alert('Please enter a valid 10-digit phone number!');
            return;
        }
        
        // Create WhatsApp message
        const whatsappMessage = `🏠 *New Property Enquiry - LuxeRealty*%0A%0A` +
            `📋 *Project:* ${encodeURIComponent(projectName)}%0A` +
            `💰 *Price:* ${encodeURIComponent(projectPrice)}%0A%0A` +
            `👤 *Name:* ${encodeURIComponent(name)}%0A` +
            `📱 *Phone:* ${encodeURIComponent(phone)}%0A` +
            `📧 *Email:* ${encodeURIComponent(email)}%0A` +
            `💬 *Message:* ${encodeURIComponent(message)}%0A%0A` +
            `----%0A_Sent from LuxeRealty Website_`;
        
        const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;
        
        window.open(whatsappURL, '_blank');
        
        // Close modal and reset form
        enquiryForm.reset();
        if (enquiryModal) {
            enquiryModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

// ============================
// CONTACT PAGE FORM
// ============================
const contactForm = document.getElementById('contactForm');
const contactWhatsapp = document.getElementById('contactWhatsapp');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        sendContactToWhatsApp();
    });
}

if (contactWhatsapp) {
    contactWhatsapp.addEventListener('click', () => {
        sendContactToWhatsApp();
    });
}

function sendContactToWhatsApp() {
    if (!contactForm) return;
    
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const phone = formData.get('phone');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    const budget = formData.get('budget') || 'Not specified';
    
    // Get checked interests
    const interests = [];
    contactForm.querySelectorAll('input[name="interest"]:checked').forEach(cb => {
        interests.push(cb.value);
    });
    
    if (!name || !phone || !email || !message) {
        alert('Please fill all required fields!');
        return;
    }
    
    if (!/^[0-9]{10}$/.test(phone)) {
        alert('Please enter a valid 10-digit phone number!');
        return;
    }
    
    const whatsappMessage = `🏠 *New Contact Form - LuxeRealty*%0A%0A` +
        `👤 *Name:* ${encodeURIComponent(name)}%0A` +
        `📱 *Phone:* ${encodeURIComponent(phone)}%0A` +
        `📧 *Email:* ${encodeURIComponent(email)}%0A` +
        `📋 *Subject:* ${encodeURIComponent(subject || 'General')}%0A` +
        `🏡 *Interested In:* ${encodeURIComponent(interests.join(', ') || 'Not specified')}%0A` +
        `💰 *Budget:* ${encodeURIComponent(budget)}%0A` +
        `💬 *Message:* ${encodeURIComponent(message)}%0A%0A` +
        `----%0A_Sent from LuxeRealty Contact Page_`;
    
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;
    window.open(whatsappURL, '_blank');
    
    contactForm.reset();
}

// ============================
// VIDEO MODAL
// ============================
const playVideoBtn = document.getElementById('playVideoBtn');
const videoModal = document.getElementById('videoModal');
const videoModalClose = document.getElementById('videoModalClose');
const videoFrame = document.getElementById('videoFrame');

if (playVideoBtn && videoModal) {
    playVideoBtn.addEventListener('click', (e) => {
        e.preventDefault();
        videoFrame.src = 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1';
        videoModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
}

if (videoModalClose && videoModal) {
    videoModalClose.addEventListener('click', () => {
        videoFrame.src = '';
        videoModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
    
    videoModal.addEventListener('click', (e) => {
        if (e.target === videoModal) {
            videoFrame.src = '';
            videoModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    });
}

// ============================
// BACK TO TOP
// ============================
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (backToTop) {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }
});

if (backToTop) {
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ============================
// PROJECTS PAGE - FILTERS
// ============================
const filterType = document.getElementById('filterType');
const filterLocation = document.getElementById('filterLocation');
const filterStatus = document.getElementById('filterStatus');
const filterBudget = document.getElementById('filterBudget');
const filterBHK = document.getElementById('filterBHK');
const filterBtn = document.getElementById('filterBtn');
const resetBtn = document.getElementById('resetBtn');
const resetFiltersBtn = document.getElementById('resetFiltersBtn');
const projectsContainer = document.getElementById('projectsContainer');
const noResults = document.getElementById('noResults');
const resultCount = document.getElementById('resultCount');

function applyFilters() {
    if (!projectsContainer) return;
    
    const typeVal = filterType ? filterType.value : 'all';
    const locationVal = filterLocation ? filterLocation.value : 'all';
    const statusVal = filterStatus ? filterStatus.value : 'all';
    const budgetVal = filterBudget ? filterBudget.value : 'all';
    const bhkVal = filterBHK ? filterBHK.value : 'all';
    
    const cards = projectsContainer.querySelectorAll('.project-card');
    let visibleCount = 0;
    
    cards.forEach(card => {
        const cardType = card.dataset.type;
        const cardLocation = card.dataset.location;
        const cardStatus = card.dataset.status;
        const cardBudget = card.dataset.budget;
        const cardBHK = card.dataset.bhk;
        
        let show = true;
        
        if (typeVal !== 'all' && cardType !== typeVal) show = false;
        if (locationVal !== 'all' && cardLocation !== locationVal) show = false;
        if (statusVal !== 'all' && cardStatus !== statusVal) show = false;
        if (budgetVal !== 'all' && cardBudget !== budgetVal) show = false;
        if (bhkVal !== 'all' && cardBHK !== bhkVal && cardBHK !== 'all') show = false;
        
        if (show) {
            card.style.display = '';
            visibleCount++;
            // Re-trigger animation
            card.classList.remove('animate');
            setTimeout(() => card.classList.add('animate'), 50);
        } else {
            card.style.display = 'none';
        }
    });
    
    // Show/hide no results message
    if (noResults) {
        noResults.style.display = visibleCount === 0 ? 'block' : 'none';
    }
    
    if (resultCount) {
        resultCount.textContent = `Showing ${visibleCount} project${visibleCount !== 1 ? 's' : ''}`;
    }
}

function resetFilters() {
    if (filterType) filterType.value = 'all';
    if (filterLocation) filterLocation.value = 'all';
    if (filterStatus) filterStatus.value = 'all';
    if (filterBudget) filterBudget.value = 'all';
    if (filterBHK) filterBHK.value = 'all';
    applyFilters();
}

if (filterBtn) filterBtn.addEventListener('click', applyFilters);
if (resetBtn) resetBtn.addEventListener('click', resetFilters);
if (resetFiltersBtn) resetFiltersBtn.addEventListener('click', resetFilters);

// Auto filter on select change
[filterType, filterLocation, filterStatus, filterBudget, filterBHK].forEach(filter => {
    if (filter) {
        filter.addEventListener('change', applyFilters);
    }
});

// ============================
// VIEW TOGGLE (Grid/List)
// ============================
const gridViewBtn = document.getElementById('gridView');
const listViewBtn = document.getElementById('listView');

if (gridViewBtn && listViewBtn && projectsContainer) {
    gridViewBtn.addEventListener('click', () => {
        gridViewBtn.classList.add('active');
        listViewBtn.classList.remove('active');
        projectsContainer.classList.remove('list-view');
    });
    
    listViewBtn.addEventListener('click', () => {
        listViewBtn.classList.add('active');
        gridViewBtn.classList.remove('active');
        projectsContainer.classList.add('list-view');
    });
}

// ============================
// FAQ ACCORDION
// ============================
function toggleFaq(element) {
    const faqItem = element.closest('.faq-item');
    const isActive = faqItem.classList.contains('active');
    
    // Close all FAQs
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Toggle clicked FAQ
    if (!isActive) {
        faqItem.classList.add('active');
    }
}

// ============================
// SMOOTH SCROLL FOR ANCHORS
// ============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            e.preventDefault();
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ============================
// ESC KEY TO CLOSE MODALS
// ============================
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close enquiry modal
        if (enquiryModal && enquiryModal.classList.contains('active')) {
            enquiryModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
        
        // Close video modal
        if (videoModal && videoModal.classList.contains('active')) {
            if (videoFrame) videoFrame.src = '';
            videoModal.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }
});

// ============================
// INITIALIZE ON DOM READY
// ============================
document.addEventListener('DOMContentLoaded', () => {
    // Trigger initial animations for visible elements
    setTimeout(() => {
        document.querySelectorAll('.project-card, .why-card, .type-card, .team-card, .award-card, .vm-card, .contact-card').forEach(el => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight) {
                el.classList.add('animate');
            }
        });
    }, 500);
});


