/* Interactive Functionality for The Beer Cafe */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Header Scroll Effect
    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Booking Modal Logic
    const bookingModal = document.getElementById('booking-modal');
    const bookBtns = document.querySelectorAll('a[href="#reservations"]');
    const closeBtn = document.querySelector('.close-modal');

    if (bookingModal) {
        bookBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                bookingModal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Prevent scroll
            });
        });

        closeBtn.addEventListener('click', () => {
            bookingModal.classList.remove('active');
            document.body.style.overflow = '';
        });

        // Close on background click
        bookingModal.addEventListener('click', (e) => {
            if (e.target === bookingModal) {
                bookingModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });

        // Handle Form Submission (Demo)
        const bookingForm = document.getElementById('booking-form');
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = bookingForm.querySelector('button[type="submit"]');
            submitBtn.textContent = 'Booking Confirmed! 🍺';
            submitBtn.style.background = '#4CAF50';

            setTimeout(() => {
                bookingModal.classList.remove('active');
                document.body.style.overflow = '';
                submitBtn.textContent = 'Reserve Table';
                submitBtn.style.background = '';
                bookingForm.reset();
            }, 2000);
        });
    }

    // 3. Menu Tab Logic
    const menuTabs = document.querySelectorAll('.menu-tab');
    const menuGrids = document.querySelectorAll('.menu-category-grid');

    if (menuTabs.length > 0) {
        menuTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                const category = tab.getAttribute('data-category');

                // Update Tabs
                menuTabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');

                // Update Grids
                menuGrids.forEach(grid => {
                    grid.classList.remove('active');
                    if (grid.id === `${category}-grid`) {
                        grid.classList.add('active');
                    }
                });
            });
        });
    }

    // 4. Smooth Scrolling for Nav Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#reservations') return; // Handled by modal

            e.preventDefault();
            const target = document.querySelector(targetId);
            if (target) {
                window.scrollTo({
                    top: target.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});
