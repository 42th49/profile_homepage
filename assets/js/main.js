// Dark Mode Toggle
const darkModeBtn = document.getElementById('dark-mode-btn');
const htmlElement = document.documentElement;

// Initialize dark mode from localStorage
function initDarkMode() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true' ||
                       (!localStorage.getItem('darkMode') && window.matchMedia('(prefers-color-scheme: dark)').matches);

    if (isDarkMode) {
        htmlElement.classList.add('dark');
    } else {
        htmlElement.classList.remove('dark');
    }
}

// Toggle dark mode
if (darkModeBtn) {
    darkModeBtn.addEventListener('click', () => {
        htmlElement.classList.toggle('dark');
        const isDarkMode = htmlElement.classList.contains('dark');
        localStorage.setItem('darkMode', isDarkMode);
    });
}

// Initialize on page load
initDarkMode();

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    // Close menu when a link is clicked
    const mobileMenuLinks = mobileMenu.querySelectorAll('a');
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });
}

// Smooth Scroll Navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');

        // Only prevent default if it's an internal navigation link
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);

            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Publications Filter
const filterButtons = document.querySelectorAll('.filter-btn');
const publicationItems = document.querySelectorAll('.publication-item');

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const selectedYear = btn.getAttribute('data-year');

        // Update active button style
        filterButtons.forEach(b => {
            b.classList.remove('bg-blue-600', 'text-white');
            b.classList.add('bg-gray-200', 'text-gray-700', 'dark:bg-gray-800', 'dark:text-gray-300');
        });
        btn.classList.remove('bg-gray-200', 'text-gray-700', 'dark:bg-gray-800', 'dark:text-gray-300');
        btn.classList.add('bg-blue-600', 'text-white');

        // Filter publications
        publicationItems.forEach(item => {
            const itemYear = item.getAttribute('data-year');
            if (selectedYear === 'all' || itemYear === selectedYear) {
                item.style.display = 'block';
                // Add fade-in animation
                item.style.animation = 'fadeIn 0.3s ease-in';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// Fade-in animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Active Navigation Highlight on Scroll
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a[href^="#"]');

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('text-blue-600', 'dark:text-blue-400', 'font-semibold');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('text-blue-600', 'dark:text-blue-400', 'font-semibold');
        }
    });
});

// Scroll to top button functionality
document.addEventListener('DOMContentLoaded', () => {
    // Add smooth transitions
    document.querySelectorAll('section').forEach(section => {
        section.style.transition = 'background-color 0.3s ease, color 0.3s ease';
    });

    // Print friendly features
    if (navigator.userAgent.indexOf('Mozilla') > -1) {
        console.log('CV ready for printing. Press Ctrl+P or Cmd+P to print.');
    }
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
    // Alt + D: Toggle dark mode
    if (e.altKey && e.key.toLowerCase() === 'd') {
        darkModeBtn?.click();
    }

    // Alt + T: Scroll to top
    if (e.altKey && e.key.toLowerCase() === 't') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
});
