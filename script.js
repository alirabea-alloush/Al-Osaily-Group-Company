document.addEventListener('DOMContentLoaded', function() {
    // إضافة شاشة التحميل
    const preloader = document.createElement('div');
    preloader.className = 'preloader';
    preloader.innerHTML = '<img src="logo.png" alt="Loading Image" class="preloader-image">';
    document.body.appendChild(preloader);
    
    setTimeout(() => {
        preloader.classList.add('hidden');
        document.body.classList.add('page-loaded');
        setTimeout(() => {
            preloader.remove();
        }, 500);
    }, 1500);
    
    // Enhanced Mobile Menu Toggle with improved interactions
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    const sideMenuOverlay = document.querySelector('.side-menu-overlay');
    
    // Create mobile menu button if it's not in the HTML
    if (!mobileMenuToggle && document.querySelector('.main-nav')) {
        const newMenuToggle = document.createElement('button');
        newMenuToggle.className = 'mobile-menu-toggle';
        newMenuToggle.setAttribute('aria-label', 'القائمة');
        newMenuToggle.innerHTML = '<span></span><span></span><span></span>';
        
        const navContainer = document.querySelector('.main-nav .container');
        if (navContainer) {
            navContainer.prepend(newMenuToggle);
        }
    }
    
    // Create side menu overlay if it's not in the HTML
    if (!sideMenuOverlay) {
        const newOverlay = document.createElement('div');
        newOverlay.className = 'side-menu-overlay';
        document.querySelector('header').appendChild(newOverlay);
    }
    
    // Get references again in case we just created them
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const navMenu = document.querySelector('.nav-links');
    const overlay = document.querySelector('.side-menu-overlay');
    
    // Add debug console log to check elements
    console.log('Menu toggle:', menuToggle);
    console.log('Nav menu:', navMenu);
    console.log('Overlay:', overlay);
    
    if (menuToggle && navMenu && overlay) {
        // Force reset in case elements were in active state
        navMenu.classList.remove('active');
        menuToggle.classList.remove('active');
        overlay.classList.remove('active');
        
        menuToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
            overlay.classList.toggle('active');
            document.body.classList.toggle('menu-open');
            
            // Debug log when menu is toggled
            console.log('Menu toggled. Active:', navMenu.classList.contains('active'));
        });
        
        // Close menu when clicking on overlay
        overlay.addEventListener('click', function() {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            overlay.classList.remove('active');
            document.body.classList.remove('menu-open');
        });
        
        // Close menu when clicking on a menu item
        const menuItems = document.querySelectorAll('.nav-menu a');
        menuItems.forEach(item => {
            item.addEventListener('click', function() {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                overlay.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        });
        
        // Close menu when pressing Escape
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                overlay.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });
    }

    // Create mobile-specific styles
    const style = document.createElement('style');
    style.textContent = `
        /* Add this class to body when menu is open to prevent scrolling */
        body.menu-open {
            overflow: hidden;
        }
        
        /* Page Load Animation */
        .page-loaded .hero-slider,
        .page-loaded .main-nav,
        .page-loaded .top-bar {
            animation: fadeIn 1s forwards;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
        }
        
        /* Preloader */
        .preloader {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background-color: #000;
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            transition: opacity 0.5s ease, visibility 0.5s ease;
        }
        
        .preloader.hidden {
            opacity: 0;
            visibility: hidden;
        }
        
        .preloader-image {
            width: 150px;
            height: auto;
            animation: pulse 1.5s ease-in-out infinite;
        }
        
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }
        
        /* Scroll to top */
        .scroll-to-top {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 45px;
            height: 45px;
            background-color: #d4af37;
            color: #000;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 20px;
            cursor: pointer;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
            z-index: 99;
        }
        
        .scroll-to-top.active {
            opacity: 1;
            visibility: visible;
        }
        
        .scroll-to-top:hover {
            background-color: #000;
            color: #d4af37;
            transform: translateY(-5px);
        }
    `;
    document.head.appendChild(style);

    // Hero Slider
    let currentSlide = 0;
    const slides = document.querySelectorAll('.hero-slider .slide');
    const dots = document.querySelectorAll('.slider-dots .dot');
    
    if (slides.length > 1) {
        // تحسين تأثير السلايدر
        slides.forEach(slide => {
            slide.querySelectorAll('h1, p, .btn').forEach((element, index) => {
                element.style.transitionDelay = (0.3 + index * 0.2) + 's';
                element.style.opacity = '0';
                element.style.transform = 'translateY(50px)';
                element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            });
        });
        
        // إضافة فئة "active" للعناصر المرئية
        function activateSlideElements(slideIndex) {
            const activeSlide = slides[slideIndex];
            activeSlide.querySelectorAll('h1, p, .btn').forEach((element, index) => {
                setTimeout(() => {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                }, 100);
            });
        }
        
        // Handle slider dots click events
        dots.forEach(dot => {
            dot.addEventListener('click', function() {
                const slideIndex = parseInt(this.getAttribute('data-slide'));
                goToSlide(slideIndex);
            });
        });
        
        // Handle arrow clicks
        const prevArrow = document.querySelector('.prev-arrow');
        const nextArrow = document.querySelector('.next-arrow');
        
        if (prevArrow) {
            prevArrow.addEventListener('click', () => {
                goToSlide(currentSlide - 1);
            });
        }
        
        if (nextArrow) {
            nextArrow.addEventListener('click', () => {
                goToSlide(currentSlide + 1);
            });
        }
        
        // Auto slide every 6 seconds
        let slideInterval = setInterval(() => {
            goToSlide(currentSlide + 1);
        }, 6000);
        
        // Pause slider on hover
        const heroSlider = document.querySelector('.hero-slider');
        heroSlider.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });
        
        heroSlider.addEventListener('mouseleave', () => {
            slideInterval = setInterval(() => {
                goToSlide(currentSlide + 1);
            }, 6000);
        });
        
        // تفعيل الشريحة الأولى
        setTimeout(() => {
            activateSlideElements(0);
        }, 500);
    }
    
    function goToSlide(index) {
        // إعادة تعيين جميع العناصر في الشرائح
        slides.forEach(slide => {
            slide.querySelectorAll('h1, p, .btn').forEach(element => {
                element.style.opacity = '0';
                element.style.transform = 'translateY(50px)';
            });
        });
        
        // Handle wrapping around
        if (index < 0) index = slides.length - 1;
        if (index >= slides.length) index = 0;
        
        // Remove active class from current slide and add to target slide
        slides[currentSlide].classList.remove('active');
        slides[index].classList.add('active');
        
        // Update dots
        if (dots.length > 0) {
            dots[currentSlide].classList.remove('active');
            dots[index].classList.add('active');
        }
        
        // Update current slide index
        currentSlide = index;
        
        // تفعيل عناصر الشريحة الحالية
        setTimeout(() => {
            activateSlideElements(index);
        }, 100);
    }

    // Mobile dropdown functionality
    const dropdowns = document.querySelectorAll('.dropdown');
    dropdowns.forEach(dropdown => {
        const link = dropdown.querySelector('a');
        
        link.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                dropdown.classList.toggle('active');
            }
        });
    });

    // Mobile sub-dropdown functionality
    const subDropdowns = document.querySelectorAll('.sub-dropdown');
    subDropdowns.forEach(subDropdown => {
        const link = subDropdown.querySelector('a');
        
        link.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                subDropdown.classList.toggle('active');
            }
        });
    });

    // Sticky Navigation
    let lastScrollTop = 0;
    const topBar = document.querySelector('.top-bar');
    const mainNav = document.querySelector('.main-nav');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 200) {
            if (scrollTop > lastScrollTop) {
                // Scrolling down
                topBar.style.transform = 'translateY(-100%)';
            } else {
                // Scrolling up
                topBar.style.transform = 'translateY(0)';
            }
            
            // Make main nav sticky
            mainNav.classList.add('sticky');
        } else {
            topBar.style.transform = 'translateY(0)';
            mainNav.classList.remove('sticky');
        }
        
        lastScrollTop = scrollTop;
    });
    
    // Scroll to top button
    const scrollTopBtn = document.createElement('div');
    scrollTopBtn.className = 'scroll-to-top';
    scrollTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    document.body.appendChild(scrollTopBtn);
    
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 500) {
            scrollTopBtn.classList.add('active');
        } else {
            scrollTopBtn.classList.remove('active');
        }
    });
    
    // إضافة تأثيرات مختلفة للأقسام
    function initSectionAnimations() {
        // عنوان الأقسام
        const sectionHeaders = document.querySelectorAll('.section-header');
        sectionHeaders.forEach(header => {
            header.classList.add('section-animate');
            header.style.opacity = '0';
            header.style.transform = 'translateY(30px)';
        });
        
        // قسم المنتجات
        const meatTypes = document.querySelectorAll('.meat-type');
        meatTypes.forEach((item, index) => {
            item.classList.add('product-animate');
            item.style.opacity = '0';
            item.style.transform = 'translateY(50px)';
            item.style.transitionDelay = (index % 3) * 0.1 + 's';
        });
        
        // قسم الاتصال
        const contactForm = document.querySelector('.contact-form-wrapper');
        if (contactForm) {
            contactForm.classList.add('contact-animate');
            contactForm.style.opacity = '0';
            contactForm.style.transform = 'translateY(30px)';
            
            const formInputs = contactForm.querySelectorAll('.form-floating');
            formInputs.forEach((input, index) => {
                input.style.opacity = '0';
                input.style.transform = 'translateX(20px)';
                input.style.transitionDelay = 0.2 + (index * 0.1) + 's';
            });
            
            const submitBtn = contactForm.querySelector('.form-submit');
            if (submitBtn) {
                submitBtn.style.opacity = '0';
                submitBtn.style.transform = 'translateY(20px)';
                submitBtn.style.transitionDelay = '0.6s';
            }
        }
        
        // قسم نور
        const noorItems = document.querySelectorAll('.noor-product-item');
        noorItems.forEach((item, index) => {
            item.classList.add('noor-animate');
            item.style.opacity = '0';
            item.style.transform = 'scale(0.9)';
            item.style.transitionDelay = index * 0.1 + 's';
        });
    }
    
    // تطبيق التأثيرات عند التمرير
    function checkScroll() {
        const animatedElements = document.querySelectorAll('.section-animate, .product-animate, .contact-animate, .noor-animate');
        const triggerPoint = window.innerHeight * 0.8;
        
        animatedElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            
            if (elementTop < triggerPoint) {
                if (element.classList.contains('section-animate')) {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                    element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                }
                else if (element.classList.contains('product-animate')) {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                }
                else if (element.classList.contains('contact-animate')) {
                    element.style.opacity = '1';
                    element.style.transform = 'translateY(0)';
                    element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                    
                    // تفعيل عناصر نموذج الاتصال
                    const formInputs = element.querySelectorAll('.form-floating');
                    formInputs.forEach(input => {
                        input.style.opacity = '1';
                        input.style.transform = 'translateX(0)';
                        input.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    });
                    
                    const submitBtn = element.querySelector('.form-submit');
                    if (submitBtn) {
                        submitBtn.style.opacity = '1';
                        submitBtn.style.transform = 'translateY(0)';
                        submitBtn.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
                    }
                }
                else if (element.classList.contains('noor-animate')) {
                    element.style.opacity = '1';
                    element.style.transform = 'scale(1)';
                    element.style.transition = 'opacity 0.7s ease, transform 0.7s ease';
                }
            }
        });
    }
    
    // تهيئة التأثيرات
    initSectionAnimations();
    
    // فحص التمرير عند تحميل الصفحة
    setTimeout(checkScroll, 500);
    
    // فحص التمرير أثناء حركة الصفحة
    window.addEventListener('scroll', checkScroll);
    
    // ضبط عند تغيير حجم النافذة
    window.addEventListener('resize', checkScroll);

    // Noor Brand Tabs
    const tabTitles = document.querySelectorAll('.tab-title');
    const tabContents = document.querySelectorAll('.noor-tab-content');
    
    // Initialize tabs - ensure first tab is active by default
    function initializeTabs() {
        if (tabTitles.length > 0 && tabContents.length > 0) {
            const firstTab = tabooTitles[0];
            const firstTabTarget = firstTab.getAttribute('data-target');
            
            tabTitles.forEach(title => title.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            firstTab.classList.add('active');
            const targetContent = document.getElementById(firstTabTarget);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        }
    }
    
    // Initialize tabs on page load
    initializeTabs();
    
    tabTitles.forEach(tab => {
        tab.addEventListener('click', function() {
            const target = this.getAttribute('data-target');
            
            // Remove active class from all tabs and contents
            tabTitles.forEach(title => title.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to current tab and content
            this.classList.add('active');
            document.getElementById(target).classList.add('active');
        });
    });
    
    // إضافة تأثير للروابط في القائمة
    const menuLinks = document.querySelectorAll('.nav-menu > li > a');
    menuLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
            this.style.transform = 'translateY(-3px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // تأثير للأزرار
    const buttons = document.querySelectorAll('.btn, .cta-button, .noor-button, .submit-btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s ease';
            this.style.transform = 'translateY(-3px) scale(1.02)';
            this.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.15)';
        });
        
        button.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
        });
    });
});