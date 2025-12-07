// ===== DOM 로드 완료 후 실행 =====
document.addEventListener('DOMContentLoaded', function() {
    initMobileMenu();
    initFAQ();
    initHeaderScroll();
    initSmoothScroll();
    duplicateReviewCards();
    initCountAnimation();
});

// ===== 모바일 메뉴 =====
function initMobileMenu() {
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileMenuClose = document.querySelector('.mobile-menu-close');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav a');
    
    // 메뉴 열기
    mobileMenuBtn?.addEventListener('click', function() {
        mobileMenu.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
    
    // 메뉴 닫기
    mobileMenuClose?.addEventListener('click', function() {
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
    
    // 링크 클릭 시 메뉴 닫기
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
    
    // 외부 클릭 시 메뉴 닫기
    document.addEventListener('click', function(e) {
        if (!mobileMenu?.contains(e.target) && !mobileMenuBtn?.contains(e.target)) {
            mobileMenu?.classList.remove('active');
            document.body.style.overflow = '';
        }
    });
}

// ===== FAQ 아코디언 =====
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question?.addEventListener('click', function() {
            // 다른 항목 닫기
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // 현재 항목 토글
            item.classList.toggle('active');
        });
    });
}

// ===== 헤더 스크롤 효과 =====
function initHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 50) {
            header?.classList.add('scrolled');
        } else {
            header?.classList.remove('scrolled');
        }
        
        lastScroll = currentScroll;
    });
}

// ===== 부드러운 스크롤 =====
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href === '#') return;
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                
                const headerHeight = document.querySelector('.header')?.offsetHeight || 70;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== 리뷰 카드 복제 (무한 스크롤 효과) =====
function duplicateReviewCards() {
    const reviewsTrack = document.querySelector('.reviews-track');
    
    if (reviewsTrack) {
        const cards = reviewsTrack.innerHTML;
        reviewsTrack.innerHTML = cards + cards;
    }
}

// ===== 숫자 카운팅 애니메이션 =====
function initCountAnimation() {
    const countElement = document.querySelector('.customer-count');
    
    if (!countElement) return;
    
    const targetNumber = 2187;
    const duration = 2000;
    const startTime = performance.now();
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCount();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(countElement);
    
    function animateCount() {
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            // easeOutQuart 이징
            const easeProgress = 1 - Math.pow(1 - progress, 4);
            const currentNumber = Math.floor(easeProgress * targetNumber);
            
            countElement.textContent = currentNumber.toLocaleString();
            
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                countElement.textContent = targetNumber.toLocaleString();
            }
        }
        
        requestAnimationFrame(update);
    }
}

// ===== 스크롤 애니메이션 (요소가 뷰포트에 들어올 때) =====
function initScrollAnimation() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(el => observer.observe(el));
}

// ===== 페이지 로드 시 애니메이션 =====
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});

// ===== 상담 버튼 클릭 시 효과 =====
document.querySelectorAll('.btn-primary, .btn-cta, .btn-consult').forEach(btn => {
    btn.addEventListener('click', function(e) {
        // 리플 효과
        const ripple = document.createElement('span');
        ripple.classList.add('ripple');
        
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
        ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

