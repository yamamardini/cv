// التحكم في الوضع النهاري/الليلي
const themeToggle = document.getElementById('themeToggle');
const body = document.body;
const themeIcon = themeToggle.querySelector('i');

// التحكم في اللغة
const languageToggle = document.getElementById('languageToggle');
const langIcon = languageToggle.querySelector('i');

// تحميل التفضيلات المحفوظة
const savedTheme = localStorage.getItem('theme') || 'light';
const savedLang = localStorage.getItem('language') || 'ar';

// تطبيق التفضيلات
if (savedTheme === 'dark') {
    enableDarkMode();
}

if (savedLang === 'en') {
    switchToEnglish();
} else {
    switchToArabic();
}

// تبديل الوضع النهاري/الليلي
themeToggle.addEventListener('click', () => {
    if (body.classList.contains('dark-mode')) {
        disableDarkMode();
    } else {
        enableDarkMode();
    }
});

function enableDarkMode() {
    body.classList.remove('light-mode');
    body.classList.add('dark-mode');
    themeIcon.classList.remove('fa-moon');
    themeIcon.classList.add('fa-sun');
    localStorage.setItem('theme', 'dark');
}

function disableDarkMode() {
    body.classList.remove('dark-mode');
    body.classList.add('light-mode');
    themeIcon.classList.remove('fa-sun');
    themeIcon.classList.add('fa-moon');
    localStorage.setItem('theme', 'light');
}

// تبديل اللغة
languageToggle.addEventListener('click', () => {
    if (body.getAttribute('dir') === 'rtl') {
        switchToEnglish();
    } else {
        switchToArabic();
    }
});

function switchToEnglish() {
    body.setAttribute('dir', 'ltr');
    body.setAttribute('lang', 'en');
    body.style.fontFamily = "'Inter', 'Almarai', sans-serif";
    langIcon.classList.remove('fa-language');
    langIcon.classList.add('fa-font');
    localStorage.setItem('language', 'en');
    
    // تحديث عناوين الأزرار
    themeToggle.title = "Toggle theme";
    languageToggle.title = "Toggle language";
}

function switchToArabic() {
    body.setAttribute('dir', 'rtl');
    body.setAttribute('lang', 'ar');
    body.style.fontFamily = "'Almarai', 'Inter', sans-serif";
    langIcon.classList.remove('fa-font');
    langIcon.classList.add('fa-language');
    localStorage.setItem('language', 'ar');
    
    // تحديث عناوين الأزرار
    themeToggle.title = "تبديل الوضع";
    languageToggle.title = "تبديل اللغة";
}

// تأثير بسيط عند النقر على الأزرار
const buttons = document.querySelectorAll('button');
buttons.forEach(button => {
    button.addEventListener('click', function() {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
    });
});

// تأثير للروابط
const links = document.querySelectorAll('a');
links.forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.opacity = '0.8';
    });
    
    link.addEventListener('mouseleave', function() {
        this.style.opacity = '1';
    });
});