/**
 * POWERHOUSE GYM - Main JavaScript
 * Pure Vanilla JS - No frameworks or libraries
 */

// ========================================
// DOM Content Loaded
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initPreloader();
    initHeader();
    initMobileMenu();
    initScrollAnimations();
    initCounterAnimations();
    initCarousel();
    initTransformationSlider();
    initScheduleTabs();
    initScheduleFilters();
    initClassFilters();
    initFAQ();
    initModals();
    initForms();
    initBMICalculator();
    initBillingToggle();
    initChatbot();
    initBackToTop();
    initOfferModal();
});

// ========================================
// Preloader
// ========================================
function initPreloader() {
    const preloader = document.getElementById('preloader');
    if (!preloader) return;
    
    window.addEventListener('load', function() {
        setTimeout(function() {
            preloader.classList.add('hidden');
        }, 500);
    });
}

// ========================================
// Header Scroll Effect
// ========================================
function initHeader() {
    const header = document.getElementById('header');
    if (!header) return;
    
    function handleScroll() {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
    
    window.addEventListener('scroll', handleScroll);
    handleScroll();
}

// ========================================
// Mobile Menu
// ========================================
function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (!hamburger || !mobileMenu) return;
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('active');
        document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close menu when clicking a link
    const mobileLinks = mobileMenu.querySelectorAll('.mobile-nav-link');
    mobileLinks.forEach(function(link) {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// ========================================
// Scroll Animations (Intersection Observer)
// ========================================
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    if (!animatedElements.length) return;
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(function(el) {
        observer.observe(el);
    });
}

// ========================================
// Counter Animations
// ========================================
function initCounterAnimations() {
    const counters = document.querySelectorAll('.stat-number[data-target]');
    
    if (!counters.length) return;
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    counters.forEach(function(counter) {
        observer.observe(counter);
    });
}

function animateCounter(element) {
    const target = parseInt(element.getAttribute('data-target'));
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;
    
    function updateCounter() {
        current += step;
        if (current < target) {
            element.textContent = Math.floor(current).toLocaleString();
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target.toLocaleString() + '+';
        }
    }
    
    updateCounter();
}

// ========================================
// Image Carousel (Virtual Tour)
// ========================================
function initCarousel() {
    const carousel = document.getElementById('tourCarousel');
    if (!carousel) return;
    
    const track = carousel.querySelector('.carousel-track');
    const slides = carousel.querySelectorAll('.carousel-slide');
    const prevBtn = carousel.querySelector('.carousel-btn.prev');
    const nextBtn = carousel.querySelector('.carousel-btn.next');
    const dotsContainer = carousel.querySelector('.carousel-dots');
    
    if (!track || !slides.length) return;
    
    let currentIndex = 0;
    const totalSlides = slides.length;
    
    // Create dots
    slides.forEach(function(_, index) {
        const dot = document.createElement('div');
        dot.classList.add('carousel-dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', function() {
            goToSlide(index);
        });
        dotsContainer.appendChild(dot);
    });
    
    const dots = dotsContainer.querySelectorAll('.carousel-dot');
    
    function goToSlide(index) {
        currentIndex = index;
        track.style.transform = 'translateX(-' + (currentIndex * 100) + '%)';
        updateDots();
    }
    
    function updateDots() {
        dots.forEach(function(dot, index) {
            dot.classList.toggle('active', index === currentIndex);
        });
    }
    
    function nextSlide() {
        currentIndex = (currentIndex + 1) % totalSlides;
        goToSlide(currentIndex);
    }
    
    function prevSlide() {
        currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
        goToSlide(currentIndex);
    }
    
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    
    // Auto-play
    setInterval(nextSlide, 5000);
}

// ========================================
// Transformation Slider
// ========================================
function initTransformationSlider() {
    const slider = document.getElementById('transformationSlider');
    if (!slider) return;
    
    const track = slider.querySelector('.transformation-track');
    const cards = slider.querySelectorAll('.transformation-card');
    const prevBtn = slider.querySelector('.slider-btn.prev');
    const nextBtn = slider.querySelector('.slider-btn.next');
    const dotsContainer = slider.querySelector('.slider-dots');
    
    if (!track || !cards.length) return;
    
    let currentIndex = 0;
    const totalCards = cards.length;
    
    // Create dots
    cards.forEach(function(_, index) {
        const dot = document.createElement('div');
        dot.classList.add('slider-dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', function() {
            goToCard(index);
        });
        dotsContainer.appendChild(dot);
    });
    
    const dots = dotsContainer.querySelectorAll('.slider-dot');
    
    function goToCard(index) {
        currentIndex = index;
        track.style.transform = 'translateX(-' + (currentIndex * 100) + '%)';
        updateDots();
    }
    
    function updateDots() {
        dots.forEach(function(dot, index) {
            dot.classList.toggle('active', index === currentIndex);
        });
    }
    
    function nextCard() {
        currentIndex = (currentIndex + 1) % totalCards;
        goToCard(currentIndex);
    }
    
    function prevCard() {
        currentIndex = (currentIndex - 1 + totalCards) % totalCards;
        goToCard(currentIndex);
    }
    
    if (prevBtn) prevBtn.addEventListener('click', prevCard);
    if (nextBtn) nextBtn.addEventListener('click', nextCard);
}

// ========================================
// Schedule Tabs
// ========================================
function initScheduleTabs() {
    const tabs = document.querySelectorAll('.schedule-tab');
    const days = document.querySelectorAll('.schedule-day');
    
    if (!tabs.length || !days.length) return;
    
    tabs.forEach(function(tab) {
        tab.addEventListener('click', function() {
            const day = this.getAttribute('data-day');
            
            tabs.forEach(function(t) { t.classList.remove('active'); });
            days.forEach(function(d) { d.classList.remove('active'); });
            
            this.classList.add('active');
            const targetDay = document.getElementById(day);
            if (targetDay) targetDay.classList.add('active');
        });
    });
}

// ========================================
// Schedule Filters
// ========================================
function initScheduleFilters() {
    const classFilter = document.getElementById('classFilter');
    const trainerFilter = document.getElementById('trainerFilter');
    
    if (!classFilter && !trainerFilter) return;
    
    function filterSchedule() {
        const classValue = classFilter ? classFilter.value : 'all';
        const trainerValue = trainerFilter ? trainerFilter.value : 'all';
        
        const items = document.querySelectorAll('.schedule-item');
        
        items.forEach(function(item) {
            const itemClass = item.getAttribute('data-class');
            const itemTrainer = item.getAttribute('data-trainer');
            
            const classMatch = classValue === 'all' || itemClass === classValue;
            const trainerMatch = trainerValue === 'all' || itemTrainer === trainerValue;
            
            item.classList.toggle('hidden', !(classMatch && trainerMatch));
        });
    }
    
    if (classFilter) classFilter.addEventListener('change', filterSchedule);
    if (trainerFilter) trainerFilter.addEventListener('change', filterSchedule);
}

// ========================================
// Class Filters (Classes Page)
// ========================================
function initClassFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const classCards = document.querySelectorAll('.class-full-card');
    
    if (!filterBtns.length || !classCards.length) return;
    
    filterBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            filterBtns.forEach(function(b) { b.classList.remove('active'); });
            this.classList.add('active');
            
            classCards.forEach(function(card) {
                const categories = card.getAttribute('data-category') || '';
                
                if (filter === 'all') {
                    card.classList.remove('hidden');
                } else {
                    card.classList.toggle('hidden', !categories.includes(filter));
                }
            });
        });
    });
}

// ========================================
// FAQ Accordion
// ========================================
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    if (!faqItems.length) return;
    
    faqItems.forEach(function(item) {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all other items
            faqItems.forEach(function(i) { i.classList.remove('active'); });
            
            // Toggle current item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

// ========================================
// Modals
// ========================================
function initModals() {
    // Generic modal close functionality
    const modals = document.querySelectorAll('.modal');
    
    modals.forEach(function(modal) {
        const closeBtn = modal.querySelector('.modal-close');
        const overlay = modal.querySelector('.modal-overlay');
        
        if (closeBtn) {
            closeBtn.addEventListener('click', function() {
                closeModal(modal);
            });
        }
        
        if (overlay) {
            overlay.addEventListener('click', function() {
                closeModal(modal);
            });
        }
    });
    
    // Book Class buttons
    const bookClassBtns = document.querySelectorAll('.book-class-btn');
    const bookingModal = document.getElementById('bookingModal');
    const bookingClassName = document.getElementById('bookingClassName');
    
    bookClassBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const className = this.getAttribute('data-class');
            if (bookingClassName) bookingClassName.textContent = className;
            openModal(bookingModal);
        });
    });
    
    // Schedule book buttons
    const scheduleBookBtns = document.querySelectorAll('.schedule-book-btn');
    scheduleBookBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const item = this.closest('.schedule-item');
            const className = item.querySelector('h4').textContent;
            if (bookingClassName) bookingClassName.textContent = className;
            openModal(bookingModal);
        });
    });
    
    // Contact Trainer buttons
    const contactTrainerBtns = document.querySelectorAll('.contact-trainer-btn');
    const trainerModal = document.getElementById('trainerModal');
    const trainerName = document.getElementById('trainerName');
    
    contactTrainerBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const trainer = this.getAttribute('data-trainer');
            if (trainerName) trainerName.textContent = trainer;
            openModal(trainerModal);
        });
    });
    
    // Membership buttons
    const membershipBtns = document.querySelectorAll('.membership-btn');
    const membershipModal = document.getElementById('membershipModal');
    const selectedPlan = document.getElementById('selectedPlan');
    
    membershipBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            const plan = this.getAttribute('data-plan');
            if (selectedPlan) selectedPlan.textContent = plan;
            openModal(membershipModal);
        });
    });
    
    // Close modal on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            modals.forEach(function(modal) {
                if (modal.classList.contains('active')) {
                    closeModal(modal);
                }
            });
        }
    });
}

function openModal(modal) {
    if (!modal) return;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

// ========================================
// Form Handling
// ========================================
function initForms() {
    const forms = document.querySelectorAll('form');
    
    forms.forEach(function(form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(form);
            const data = {};
            formData.forEach(function(value, key) {
                data[key] = value;
            });
            
            // Log to console (demo mode)
            console.log('Form Submission (Demo Mode):', data);
            
            // Store in localStorage
            const submissions = JSON.parse(localStorage.getItem('gymFormSubmissions') || '[]');
            submissions.push({
                formId: form.id || 'unknown',
                data: data,
                timestamp: new Date().toISOString()
            });
            localStorage.setItem('gymFormSubmissions', JSON.stringify(submissions));
            
            // Show success message
            showFormSuccess(form);
            
            // Reset form
            form.reset();
            
            // Close modal if in one
            const modal = form.closest('.modal');
            if (modal) {
                setTimeout(function() {
                    closeModal(modal);
                }, 2000);
            }
        });
    });
}

function showFormSuccess(form) {
    // Create success message
    const successMsg = document.createElement('div');
    successMsg.className = 'form-success-message';
    successMsg.innerHTML = '<i class="fas fa-check-circle"></i> Thanks for your interest! In production, this would submit to our CRM system.';
    successMsg.style.cssText = 'padding: 1rem; background: rgba(46, 204, 113, 0.2); border: 1px solid #2ecc71; border-radius: 8px; color: #2ecc71; text-align: center; margin-top: 1rem;';
    
    // Remove existing success message if any
    const existing = form.querySelector('.form-success-message');
    if (existing) existing.remove();
    
    // Add to form
    form.appendChild(successMsg);
    
    // Remove after 5 seconds
    setTimeout(function() {
        successMsg.remove();
    }, 5000);
}

// ========================================
// BMI Calculator
// ========================================
function initBMICalculator() {
    const bmiForm = document.getElementById('bmiForm');
    if (!bmiForm) return;
    
    const unitBtns = document.querySelectorAll('.unit-btn');
    const imperialInputs = document.querySelectorAll('.imperial-inputs');
    const metricInputs = document.querySelectorAll('.metric-inputs');
    
    let currentUnit = 'imperial';
    
    // Unit toggle
    unitBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
            currentUnit = this.getAttribute('data-unit');
            
            unitBtns.forEach(function(b) { b.classList.remove('active'); });
            this.classList.add('active');
            
            imperialInputs.forEach(function(el) {
                el.style.display = currentUnit === 'imperial' ? '' : 'none';
            });
            metricInputs.forEach(function(el) {
                el.style.display = currentUnit === 'metric' ? '' : 'none';
            });
        });
    });
    
    // Calculate BMI
    bmiForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let bmi;
        
        if (currentUnit === 'imperial') {
            const feet = parseFloat(document.getElementById('heightFeet').value) || 0;
            const inches = parseFloat(document.getElementById('heightInches').value) || 0;
            const weight = parseFloat(document.getElementById('weightLbs').value) || 0;
            
            const totalInches = (feet * 12) + inches;
            if (totalInches > 0 && weight > 0) {
                bmi = (weight / (totalInches * totalInches)) * 703;
            }
        } else {
            const heightCm = parseFloat(document.getElementById('heightCm').value) || 0;
            const weightKg = parseFloat(document.getElementById('weightKg').value) || 0;
            
            const heightM = heightCm / 100;
            if (heightM > 0 && weightKg > 0) {
                bmi = weightKg / (heightM * heightM);
            }
        }
        
        if (bmi) {
            displayBMIResult(bmi);
        }
    });
}

function displayBMIResult(bmi) {
    const resultDiv = document.getElementById('bmiResult');
    const bmiNumber = document.getElementById('bmiNumber');
    const bmiCategory = document.getElementById('bmiCategory');
    const bmiMessage = document.getElementById('bmiMessage');
    
    if (!resultDiv) return;
    
    bmiNumber.textContent = bmi.toFixed(1);
    
    let category, message, color;
    
    if (bmi < 18.5) {
        category = 'Underweight';
        message = 'You may need to gain some weight. Consider consulting with our nutrition experts.';
        color = '#3498db';
    } else if (bmi < 25) {
        category = 'Normal Weight';
        message = 'Great job! You\'re in a healthy weight range. Keep up the good work!';
        color = '#2ecc71';
    } else if (bmi < 30) {
        category = 'Overweight';
        message = 'You might benefit from our fitness programs. Let\'s work together on your goals!';
        color = '#f39c12';
    } else {
        category = 'Obese';
        message = 'We\'re here to help! Our trainers can create a personalized plan for you.';
        color = '#e74c3c';
    }
    
    bmiCategory.textContent = category;
    bmiCategory.style.color = color;
    bmiMessage.textContent = message;
    
    resultDiv.style.display = 'block';
}

// ========================================
// Billing Toggle (Pricing Page)
// ========================================
function initBillingToggle() {
    const toggle = document.getElementById('billingToggle');
    if (!toggle) return;
    
    const monthlyPrices = document.querySelectorAll('.monthly-price');
    const annualPrices = document.querySelectorAll('.annual-price');
    const annualNotes = document.querySelectorAll('.annual-note');
    
    toggle.addEventListener('change', function() {
        const isAnnual = this.checked;
        
        monthlyPrices.forEach(function(el) {
            el.style.display = isAnnual ? 'none' : '';
        });
        annualPrices.forEach(function(el) {
            el.style.display = isAnnual ? '' : 'none';
        });
        annualNotes.forEach(function(el) {
            el.style.display = isAnnual ? '' : 'none';
        });
    });
}

// ========================================
// Chatbot
// ========================================
function initChatbot() {
    const chatbot = document.getElementById('chatbot');
    if (!chatbot) return;
    
    const toggleBtn = document.getElementById('chatbotToggle');
    const window = document.getElementById('chatbotWindow');
    const closeBtn = chatbot.querySelector('.chatbot-close');
    const messagesContainer = document.getElementById('chatbotMessages');
    const optionsContainer = document.getElementById('chatbotOptions');
    const input = document.getElementById('chatInput');
    const sendBtn = document.getElementById('chatSend');
    const badge = chatbot.querySelector('.chatbot-badge');
    
    const responses = {
        pricing: "Our membership plans start at $29/month for Basic, $59/month for Premium (most popular!), and $99/month for VIP. All plans include a 7-day free trial! Would you like me to help you choose the right plan?",
        classes: "We offer a variety of classes including Strength Training, HIIT, Yoga, Boxing, Spin, and Pilates. Classes run from 6 AM to 9 PM daily. Check our schedule page for specific times!",
        trial: "Great choice! Our free trial includes 7 days of full gym access, one group class, and a complimentary fitness assessment. Visit our Contact page to sign up, or I can help you right here!",
        hours: "We're open Monday-Friday 5 AM to 11 PM, and Saturday-Sunday 6 AM to 10 PM. VIP members enjoy 24/7 access!",
        default: "Thanks for your message! For immediate assistance, please call us at (555) 123-4567 or visit our Contact page. Is there anything specific I can help you with?"
    };
    
    // Toggle chatbot window
    toggleBtn.addEventListener('click', function() {
        window.classList.toggle('active');
        if (badge) badge.style.display = 'none';
    });
    
    closeBtn.addEventListener('click', function() {
        window.classList.remove('active');
    });
    
    // Handle option clicks
    const options = optionsContainer.querySelectorAll('.chat-option');
    options.forEach(function(option) {
        option.addEventListener('click', function() {
            const responseKey = this.getAttribute('data-response');
            const userMessage = this.textContent;
            
            addMessage(userMessage, 'user');
            
            setTimeout(function() {
                addMessage(responses[responseKey] || responses.default, 'bot');
            }, 500);
        });
    });
    
    // Handle text input
    function sendMessage() {
        const message = input.value.trim();
        if (!message) return;
        
        addMessage(message, 'user');
        input.value = '';
        
        setTimeout(function() {
            // Simple keyword matching
            let response = responses.default;
            const lowerMessage = message.toLowerCase();
            
            if (lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('membership')) {
                response = responses.pricing;
            } else if (lowerMessage.includes('class') || lowerMessage.includes('schedule')) {
                response = responses.classes;
            } else if (lowerMessage.includes('trial') || lowerMessage.includes('free')) {
                response = responses.trial;
            } else if (lowerMessage.includes('hour') || lowerMessage.includes('open') || lowerMessage.includes('time')) {
                response = responses.hours;
            }
            
            addMessage(response, 'bot');
        }, 800);
    }
    
    sendBtn.addEventListener('click', sendMessage);
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') sendMessage();
    });
    
    function addMessage(text, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'chat-message ' + type;
        messageDiv.innerHTML = '<p>' + text + '</p>';
        messagesContainer.appendChild(messageDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
}

// ========================================
// Back to Top Button
// ========================================
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    if (!backToTop) return;
    
    function toggleButton() {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }
    
    window.addEventListener('scroll', toggleButton);
    
    backToTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ========================================
// Special Offer Modal (Timed Popup)
// ========================================
function initOfferModal() {
    const offerModal = document.getElementById('offerModal');
    if (!offerModal) return;
    
    // Check if user has already seen the offer
    const hasSeenOffer = localStorage.getItem('hasSeenOffer');
    
    if (!hasSeenOffer) {
        // Show after 10 seconds
        setTimeout(function() {
            openModal(offerModal);
            localStorage.setItem('hasSeenOffer', 'true');
        }, 10000);
    }
    
    // Countdown timer
    const countdownEl = document.getElementById('offerCountdown');
    if (countdownEl) {
        let hours = 23, minutes = 59, seconds = 59;
        
        setInterval(function() {
            seconds--;
            if (seconds < 0) {
                seconds = 59;
                minutes--;
                if (minutes < 0) {
                    minutes = 59;
                    hours--;
                    if (hours < 0) {
                        hours = 23;
                    }
                }
            }
            
            countdownEl.textContent = 
                String(hours).padStart(2, '0') + ':' + 
                String(minutes).padStart(2, '0') + ':' + 
                String(seconds).padStart(2, '0');
        }, 1000);
    }
    
    // Handle offer form
    const offerForm = document.getElementById('offerForm');
    if (offerForm) {
        offerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            console.log('Offer claimed for:', email);
            localStorage.setItem('offerEmail', email);
            
            // Show success
            this.innerHTML = '<p style="color: #2ecc71; font-size: 1.25rem;"><i class="fas fa-check-circle"></i> Offer claimed! Check your email.</p>';
            
            setTimeout(function() {
                closeModal(offerModal);
            }, 2000);
        });
    }
}

// ========================================
// Download Schedule (Demo)
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    const downloadBtn = document.getElementById('downloadSchedule');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function() {
            alert('Demo Mode: In production, this would download a PDF of the weekly schedule.');
            console.log('Schedule download requested');
        });
    }
});

// ========================================
// Smooth Scroll for Anchor Links
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(function(link) {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const headerHeight = document.getElementById('header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// ========================================
// Form Validation Helpers
// ========================================
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\d\s\-\(\)\+]{10,}$/;
    return re.test(phone);
}

// ========================================
// Local Storage Helpers
// ========================================
function saveToLocalStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (e) {
        console.error('Error saving to localStorage:', e);
        return false;
    }
}

function getFromLocalStorage(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (e) {
        console.error('Error reading from localStorage:', e);
        return null;
    }
}

// ========================================
// Console Welcome Message
// ========================================
console.log('%c POWERHOUSE GYM ', 'background: linear-gradient(135deg, #e63946, #ff6b35); color: white; font-size: 24px; font-weight: bold; padding: 10px 20px; border-radius: 5px;');
console.log('%c Transform Your Body & Mind ', 'color: #e63946; font-size: 14px;');
console.log('Demo Mode: Form submissions are logged to console and stored in localStorage.');
