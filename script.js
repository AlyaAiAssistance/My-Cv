// toggle icon navbar
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}

// scroll sections
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -10% 0px' 
};

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show-animate');
            
            // Active navbar links logic
            let id = entry.target.getAttribute('id');
            navLinks.forEach(links => {
                links.classList.remove('active');
                let targetLink = document.querySelector('header nav a[href*=' + id + ']');
                if (targetLink) {
                    targetLink.classList.add('active');
                }
            });
        }
    });
}, observerOptions);

sections.forEach(sec => {
    sectionObserver.observe(sec);
});

// Initial check for sections already in view
window.addEventListener('load', () => {
    sections.forEach(sec => {
        const rect = sec.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom >= 0) {
            sec.classList.add('show-animate');
        }
    });
});

window.onscroll = () => {
    // sticky navbar
    let header = document.querySelector('header');
    header.classList.toggle('sticky', window.scrollY > 100);

    // remove toggle icon and navbar when click navbar links (scroll)
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');

    // animation footer on scroll
    let footer = document.querySelector('footer');
    if (footer) {
        footer.classList.toggle('show-animate', this.innerHeight + this.scrollY >= document.scrollingElement.scrollHeight - 20);
    }
}

// Dynamic Year Calculation for Education
const academicYearDisplay = document.getElementById('academic-year-display');
if (academicYearDisplay) {
    const startYear = 2025;
    const currentYear = new Date().getFullYear();
    let academicYear = currentYear - startYear + 1;
    
    if (academicYear < 1) academicYear = 1;
    if (academicYear > 4) academicYear = 4;
    
    const suffixes = ["th", "st", "nd", "rd"];
    const suffix = (academicYear >= 1 && academicYear <= 3) ? suffixes[academicYear] : suffixes[0];
    
    academicYearDisplay.textContent = `${academicYear}${suffix} Year`;
}

// Dynamic Copyright Year
const copyrightYear = document.getElementById('copyright-year');
if (copyrightYear) {
    copyrightYear.textContent = new Date().getFullYear();
}

// Cycling Titles
const textAnimateH3 = document.querySelector('.text-animate h3');
if (textAnimateH3) {
    const titles = [
        "AI Automation Developer",
        "Full Stack Web Developer",
        "B.Tech CSE Student"
    ];
    let titleIndex = 0;

    setInterval(() => {
        titleIndex = (titleIndex + 1) % titles.length;
        textAnimateH3.textContent = titles[titleIndex];
    }, 6000); 
}
