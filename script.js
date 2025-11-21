document.addEventListener('DOMContentLoaded', function () {
    let backToTopBtn = document.getElementById("backToTopBtn");
    window.onscroll = function () {
        if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
            backToTopBtn.classList.remove("d-none");
            backToTopBtn.classList.add("d-block");
        } else {
            backToTopBtn.classList.remove("d-block");
            backToTopBtn.classList.add("d-none");
        }
    };
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                updateActiveNavLink(this.getAttribute('href'));
            }
        });
    });
    const bookingForm = document.querySelector('#book-table-section form');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const name = this.querySelector('input[type="text"]').value;
            const phone = this.querySelector('input[type="tel"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const guests = this.querySelector('select').value;
            const date = this.querySelector('input[type="date"]').value;
            if (!name || !phone || !email || !guests || !date) {
                showAlert('Please fill in all fields.', 'danger');
                return;
            }
            if (!isValidEmail(email)) {
                showAlert('Please enter a valid email address.', 'danger');
                return;
            }
            if (!isValidPhone(phone)) {
                showAlert('Please enter a valid phone number.', 'danger');
                return;
            }
            showAlert('Table booked successfully! We will contact you shortly.', 'success');
            this.reset();
        });
    }
    const signInForm = document.querySelector('#signInModal form');
    const signUpForm = document.querySelector('#signUpModal form');
    if (signInForm) {
        signInForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const email = this.querySelector('#signInEmail').value;
            const password = this.querySelector('#signInPassword').value;
            if (!email || !password) {
                showAlert('Please fill in all fields.', 'danger', '#signInModal .modal-body');
                return;
            }
            if (!isValidEmail(email)) {
                showAlert('Please enter a valid email address.', 'danger', '#signInModal .modal-body');
                return;
            }
            showAlert('Sign in successful!', 'success', '#signInModal .modal-body');
            setTimeout(() => {
                bootstrap.Modal.getInstance(document.getElementById('signInModal')).hide();
            }, 2000);
        });
    }
    if (signUpForm) {
        signUpForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const name = this.querySelector('#signUpName').value;
            const email = this.querySelector('#signUpEmail').value;
            const password = this.querySelector('#signUpPassword').value;
            if (!name || !email || !password) {
                showAlert('Please fill in all fields.', 'danger', '#signUpModal .modal-body');
                return;
            }
            if (!isValidEmail(email)) {
                showAlert('Please enter a valid email address.', 'danger', '#signUpModal .modal-body');
                return;
            }
            if (password.length < 6) {
                showAlert('Password must be at least 6 characters long.', 'danger', '#signUpModal .modal-body');
                return;
            }
            showAlert('Registration successful!', 'success', '#signUpModal .modal-body');
            setTimeout(() => {
                bootstrap.Modal.getInstance(document.getElementById('signUpModal')).hide();
            }, 2000);
        });
    }
    document.querySelectorAll('.btn-warning.rounded-circle').forEach(button => {
        button.addEventListener('click', function (e) {
            e.preventDefault();
            const card = this.closest('.card');
            const itemName = card.querySelector('.card-title').textContent;
            const itemPrice = card.querySelector('.fs-5').textContent;
            showAlert(`${itemName} added to cart!`, 'success');
            this.innerHTML = '<i class="bi bi-check fs-5 text-light"></i>';
            setTimeout(() => {
                this.innerHTML = '<i class="bi bi-basket3-fill fs-5 text-light"></i>';
            }, 1000);
        });
    });
    const images = document.querySelectorAll('img');
    const imageOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px 50px 0px'
    };
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    }, imageOptions);
    images.forEach(img => {
        if (img.classList.contains('lazy')) {
            imageObserver.observe(img);
        }
    });
    const heroCarousel = document.getElementById('heroCarousel');
    if (heroCarousel) {
        const carousel = new bootstrap.Carousel(heroCarousel, {
            interval: 5000,
            wrap: true,
            touch: true
        });
        heroCarousel.addEventListener('mouseenter', () => {
            carousel.pause();
        });
        heroCarousel.addEventListener('mouseleave', () => {
            carousel.cycle();
        });
    }
    window.addEventListener('scroll', function () {
        updateActiveNavLinkOnScroll();
    });
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    const tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}
function isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
}
function showAlert(message, type, container = 'body') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type} alert-dismissible fade show`;
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    const targetContainer = container === 'body' ? document.body : document.querySelector(container);
    targetContainer.insertBefore(alertDiv, targetContainer.firstChild);
    setTimeout(() => {
        if (alertDiv.parentNode) {
            alertDiv.remove();
        }
    }, 5000);
}
function updateActiveNavLink(href) {
    document.querySelectorAll('.navbar-nav .nav-link').forEach(link => {
        link.classList.remove('active');
    });
    const activeLink = document.querySelector(`.navbar-nav .nav-link[href="${href}"]`);
    if (activeLink) {
        activeLink.classList.add('active');
    }
}
function updateActiveNavLinkOnScroll() {
    const sections = document.querySelectorAll('section, #home-section');
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    let currentSection = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = '#' + section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === currentSection) {
            link.classList.add('active');
        }
    });
}
document.addEventListener('click', function (e) {
    if (e.target.classList.contains('btn') || e.target.closest('.btn')) {
        const button = e.target.classList.contains('btn') ? e.target : e.target.closest('.btn');
        if (button.type === 'submit' || button.getAttribute('type') === 'submit') {
            const originalText = button.innerHTML;
            button.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Loading...';
            button.disabled = true;
            setTimeout(() => {
                button.innerHTML = originalText;
                button.disabled = false;
            }, 2000);
        }
    }
});
window.addEventListener('scroll', function () {
    const scrolled = window.pageYOffset;
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        heroSection.style.backgroundPositionY = -(scrolled * 0.5) + 'px';
    }
});
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.card, .offer-image, .cursive-font');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrollAnimations);
} else {
    initScrollAnimations();
}