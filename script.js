// 1. المنيو في الموبايل
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('nav-open');
    menuToggle.innerHTML = navMenu.classList.contains('nav-open')? 
        '<i class="fas fa-times"></i>' : '<i class="fas fa-bars"></i>';
});

// 2. الدارك مود
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    if (body.classList.contains('dark-mode')) {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        localStorage.setItem('theme', 'dark');
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
        localStorage.setItem('theme', 'light');
    }
});

// حفظ الثيم
if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

// 3. حاسبة الأتعاب
const calcBtn = document.getElementById('calcBtn');
const caseType = document.getElementById('caseType');
const calcResult = document.getElementById('calcResult');

calcBtn.addEventListener('click', () => {
    const fees = {
        'مدني': '5000 - 15000 جنيه',
        'جنائي': '10000 - 50000 جنيه',
        'أسرة': '3000 - 10000 جنيه',
        'شركات': '15000 - 100000 جنيه',
        'عقاري': '7000 - 25000 جنيه'
    };
    
    if (caseType.value) {
        calcResult.innerHTML = `الأتعاب التقديرية: <strong>${fees[caseType.value]}</strong>`;
        calcResult.style.display = 'block';
    } else {
        calcResult.innerHTML = 'اختر نوع القضية أولاً';
        calcResult.style.display = 'block';
    }
});

// 4. الأسئلة الشائعة Accordion
const accordions = document.querySelectorAll('.accordion-title');

accordions.forEach(btn => {
    btn.addEventListener('click', () => {
        const content = btn.nextElementSibling;
        const span = btn.querySelector('span');
        
        // اقفلي الباقي
        accordions.forEach(otherBtn => {
            if (otherBtn !== btn) {
                otherBtn.nextElementSibling.classList.remove('open');
                otherBtn.querySelector('span').textContent = '+';
            }
        });
        
        // افتحي/اقفلي الحالي
        content.classList.toggle('open');
        span.textContent = content.classList.contains('open')? '−' : '+';
    });
});

// 5. فورم الواتساب
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const message = document.getElementById('message').value;
    
    // غيري الرقم ده لرقم المكتب الحقيقي
    const whatsappNumber = '201000000000';
    const text = `مرحبا، أنا ${name}%0Aرقمي: ${phone}%0Aاستفساري: ${message}`;
    
    window.open(`https://wa.me/${whatsappNumber}?text=${text}`, '_blank');
});

// 6. قفل المنيو لما تدوسي على لينك
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('nav-open');
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    });
});