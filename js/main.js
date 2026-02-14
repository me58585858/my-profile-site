// ========================================
// 프로필 웹사이트 JavaScript 로직
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    initDarkMode();
    initMobileMenu();
    initScrollAnimations();
    initSmoothScroll();
});

// ========================================
// 1. 다크모드 초기화 및 토글
// ========================================
function initDarkMode() {
    const darkModeToggle = document.getElementById('darkModeToggle');
    const sunIcon = document.getElementById('sunIcon');
    const moonIcon = document.getElementById('moonIcon');
    const html = document.documentElement;

    // 토글 버튼 클릭 이벤트
    darkModeToggle.addEventListener('click', function() {
        // dark 클래스 토글
        html.classList.toggle('dark');

        // localStorage에 설정 저장
        if (html.classList.contains('dark')) {
            localStorage.setItem('theme', 'dark');
        } else {
            localStorage.setItem('theme', 'light');
        }

        // 아이콘 업데이트
        updateDarkModeIcon();
    });

    // 아이콘 업데이트 함수
    function updateDarkModeIcon() {
        if (html.classList.contains('dark')) {
            sunIcon.classList.remove('hidden');
            moonIcon.classList.add('hidden');
        } else {
            sunIcon.classList.add('hidden');
            moonIcon.classList.remove('hidden');
        }
    }

    // 초기 아이콘 상태 설정
    updateDarkModeIcon();
}

// ========================================
// 2. 모바일 메뉴 토글
// ========================================
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');
    const menuIcon = document.getElementById('menuIcon');
    const closeIcon = document.getElementById('closeIcon');
    const mobileLinks = mobileMenu.querySelectorAll('a');

    // 메뉴 버튼 클릭 이벤트
    mobileMenuBtn.addEventListener('click', function() {
        mobileMenu.classList.toggle('hidden');
        menuIcon.classList.toggle('hidden');
        closeIcon.classList.toggle('hidden');
    });

    // 메뉴 링크 클릭 시 메뉴 닫기
    mobileLinks.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenu.classList.add('hidden');
            menuIcon.classList.remove('hidden');
            closeIcon.classList.add('hidden');
        });
    });

    // 외부 클릭 시 메뉴 닫기
    document.addEventListener('click', function(event) {
        if (!mobileMenuBtn.contains(event.target) && !mobileMenu.contains(event.target)) {
            mobileMenu.classList.add('hidden');
            menuIcon.classList.remove('hidden');
            closeIcon.classList.add('hidden');
        }
    });
}

// ========================================
// 3. 스크롤 애니메이션 (Intersection Observer)
// ========================================
function initScrollAnimations() {
    // 애니메이션할 요소들 선택
    const sections = document.querySelectorAll('section');
    const cards = document.querySelectorAll('[class*="grid"] > div');

    // Intersection Observer 옵션
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    // Observer 생성
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 요소가 뷰포트에 진입할 때 애니메이션 추가
                if (!entry.target.classList.contains('animate-fade-in-up')) {
                    entry.target.classList.add('animate-fade-in-up');
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // 섹션에 observer 적용
    sections.forEach(section => {
        observer.observe(section);
    });

    // 카드에 observer 적용
    cards.forEach(card => {
        observer.observe(card);
    });
}

// ========================================
// 4. 스무스 스크롤
// ========================================
function initSmoothScroll() {
    // 모든 내부 링크 선택
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');

            // home 링크는 처리하지 않음 (기본 동작)
            if (href === '#home' || href === '#') {
                return;
            }

            e.preventDefault();

            // 대상 요소 찾기
            const targetElement = document.querySelector(href);
            if (targetElement) {
                // 네비게이션 바 높이 고려 (64px = 16 * 4 = h-16)
                const navHeight = 64;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;

                // 스무스 스크롤
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ========================================
// 5. 네비게이션 바 스크롤 효과 (선택사항)
// ========================================
window.addEventListener('scroll', function() {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
    } else {
        nav.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.05)';
    }
});

console.log('✅ 프로필 웹사이트 스크립트 로드 완료');
