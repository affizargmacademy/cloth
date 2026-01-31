/* ============================================
   CLOTH - Main JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    // ============================================
    // MOBILE MENU
    // ============================================
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');

    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', function () {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
            document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
        });

        // Close menu when clicking on link
        const mobileLinks = mobileMenu.querySelectorAll('a');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
    }

    // ============================================
    // SCROLL TO TOP
    // ============================================
    const scrollTopBtn = document.getElementById('scrollTop');

    if (scrollTopBtn) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        });

        scrollTopBtn.addEventListener('click', function () {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ============================================
    // NAVBAR SCROLL EFFECT
    // ============================================
    const navbar = document.querySelector('.navbar');

    if (navbar) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // ============================================
    // PRODUCT FILTERS
    // ============================================
    const filterBtns = document.querySelectorAll('.product-filters .filter-btn, .blog-filters .filter-btn');
    const productItems = document.querySelectorAll('.product-item, .blog-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');

            const filter = this.getAttribute('data-filter');

            productItems.forEach(item => {
                const category = item.getAttribute('data-category');

                if (filter === 'all' || category === filter) {
                    item.style.display = '';
                    item.style.animation = 'fadeIn 0.5s ease';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });

    // ============================================
    // FAQ ACCORDION
    // ============================================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');

        if (question) {
            question.addEventListener('click', function () {
                // Close other items
                faqItems.forEach(otherItem => {
                    if (otherItem !== item) {
                        otherItem.classList.remove('active');
                    }
                });

                // Toggle current item
                item.classList.toggle('active');
            });
        }
    });

    // ============================================
    // NEWSLETTER FORM
    // ============================================
    const newsletterForm = document.getElementById('newsletterForm');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function (e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;

            // Show success message
            alert('Terima kasih telah berlangganan! Email: ' + email);
            this.reset();
        });
    }

    // ============================================
    // CONTACT FORM - SEND TO WHATSAPP
    // ============================================
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const name = this.querySelector('#name').value;
            const phone = this.querySelector('#phone').value;
            const email = this.querySelector('#email').value || 'Tidak diisi';
            const subject = this.querySelector('#subject').value;
            const message = this.querySelector('#message').value;

            const waNumber = '6281234567890';
            const waMessage = `*Pesan dari Website Cloth*%0A%0A*Nama:* ${name}%0A*WhatsApp:* ${phone}%0A*Email:* ${email}%0A*Subjek:* ${subject}%0A%0A*Pesan:*%0A${message}`;

            const waUrl = `https://wa.me/${waNumber}?text=${waMessage}`;

            window.open(waUrl, '_blank');
        });
    }

    // ============================================
    // SIZE SELECTOR
    // ============================================
    const sizeBtns = document.querySelectorAll('.size-btn');

    sizeBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            sizeBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // ============================================
    // COLOR SELECTOR
    // ============================================
    const colorBtns = document.querySelectorAll('.color-btn');

    colorBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            colorBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // ============================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

});

// ============================================
// PAYMENT POPUP
// ============================================
function openPaymentPopup(packageName, price, description) {
    const popup = document.getElementById('paymentPopup');
    const nameEl = document.getElementById('packageName');
    const priceEl = document.getElementById('packagePrice');
    const descEl = document.getElementById('packageDescription');

    if (popup && nameEl && priceEl) {
        nameEl.textContent = packageName;
        priceEl.textContent = 'Rp ' + price.toLocaleString('id-ID');
        if (descEl) {
            descEl.textContent = description || '';
        }
        popup.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closePaymentPopup() {
    const popup = document.getElementById('paymentPopup');

    if (popup) {
        popup.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Payment form submit
document.addEventListener('DOMContentLoaded', function () {
    const paymentForm = document.getElementById('paymentForm');

    if (paymentForm) {
        paymentForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const formData = new FormData(this);
            const packageName = document.getElementById('packageName').textContent;
            const packagePrice = document.getElementById('packagePrice').textContent;

            const waNumber = '6281234567890';
            const waMessage = `*Pembayaran Investasi Cloth*%0A%0A*Paket:* ${packageName}%0A*Harga:* ${packagePrice}%0A%0A*Data Investor:*%0A*Nama:* ${formData.get('fullName')}%0A*Email:* ${formData.get('email')}%0A*WhatsApp:* ${formData.get('phone')}%0A*Metode Pembayaran:* ${formData.get('paymentMethod')}%0A%0AMohon konfirmasi untuk melanjutkan pembayaran.`;

            const waUrl = `https://wa.me/${waNumber}?text=${waMessage}`;

            window.open(waUrl, '_blank');
            closePaymentPopup();
        });
    }
});

// ============================================
// VIDEO MODAL
// ============================================
function playVideo() {
    const modal = document.getElementById('videoModal');
    const iframe = document.getElementById('videoFrame');

    if (modal && iframe) {
        iframe.src = 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1';
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeVideo() {
    const modal = document.getElementById('videoModal');
    const iframe = document.getElementById('videoFrame');

    if (modal && iframe) {
        iframe.src = '';
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ============================================
// ADD TO CART
// ============================================
function addToCart() {
    const cartCount = document.querySelector('.cart-count');

    if (cartCount) {
        let count = parseInt(cartCount.textContent) || 0;
        count++;
        cartCount.textContent = count;

        // Animation
        cartCount.style.transform = 'scale(1.3)';
        setTimeout(() => {
            cartCount.style.transform = 'scale(1)';
        }, 200);
    }

    alert('Produk berhasil ditambahkan ke keranjang!');
}

// ============================================
// SOCIAL SHARE FUNCTIONS
// ============================================
function shareToFacebook() {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank', 'width=600,height=400');
}

function shareToTwitter() {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(document.title);
    window.open(`https://twitter.com/intent/tweet?url=${url}&text=${title}`, '_blank', 'width=600,height=400');
}

function shareToWhatsApp() {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent(document.title);
    window.open(`https://wa.me/?text=${title}%20${url}`, '_blank');
}

function shareToLinkedIn() {
    const url = encodeURIComponent(window.location.href);
    window.open(`https://www.linkedin.com/shareArticle?mini=true&url=${url}`, '_blank', 'width=600,height=400');
}

function copyLink() {
    navigator.clipboard.writeText(window.location.href).then(function () {
        alert('Link berhasil disalin!');
    });
}

// ============================================
// TABLE OF CONTENTS TOGGLE
// ============================================
function toggleTOC() {
    const tocWrapper = document.querySelector('.toc-wrapper');

    if (tocWrapper) {
        tocWrapper.classList.toggle('collapsed');
    }
}

// ============================================
// CSS ANIMATION KEYFRAMES
// ============================================
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .navbar.scrolled {
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
    }
`;
document.head.appendChild(style);
