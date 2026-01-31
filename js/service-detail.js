/* ============================================
   CLOTH - Service Detail Page JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', function () {

    // Service Data - Bisa diambil dari API atau database
    const servicesData = {
        'custom-design': {
            title: 'Custom Design',
            subtitle: 'Layanan desain kustom untuk streetwear unik',
            image: 'https://images.unsplash.com/photo-1576153192396-487f95b032d3?w=800&h=500&fit=crop',
            price: 'Rp 500.000',
            priceNote: 'Mulai dari / per desain'
        },
        'produksi-massal': {
            title: 'Produksi Massal',
            subtitle: 'Solusi produksi massal untuk brand fashion Anda',
            image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&h=500&fit=crop',
            price: 'Rp 75.000',
            priceNote: 'Mulai dari / per pcs (min. 50 pcs)'
        },
        'konsultasi-branding': {
            title: 'Konsultasi Branding',
            subtitle: 'Konsultasi branding lengkap untuk identitas brand yang kuat',
            image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800&h=500&fit=crop',
            price: 'Rp 2.500.000',
            priceNote: 'Paket lengkap'
        },
        'distribusi-logistik': {
            title: 'Distribusi & Logistik',
            subtitle: 'Layanan distribusi dan logistik terintegrasi',
            image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=500&fit=crop',
            price: 'Rp 15.000',
            priceNote: 'Mulai dari / per paket'
        }
    };

    // Get service ID from URL
    const urlParams = new URLSearchParams(window.location.search);
    const serviceId = urlParams.get('id') || 'custom-design';

    // Get service data
    const service = servicesData[serviceId] || servicesData['custom-design'];

    // Update page content
    const titleEl = document.getElementById('serviceTitle');
    const subtitleEl = document.getElementById('serviceSubtitle');
    const breadcrumbEl = document.getElementById('serviceBreadcrumb');
    const imageEl = document.getElementById('serviceImage');
    const priceMainEl = document.querySelector('.price-main');
    const priceNoteEl = document.querySelector('.price-note');

    if (titleEl) titleEl.textContent = service.title;
    if (subtitleEl) subtitleEl.textContent = service.subtitle;
    if (breadcrumbEl) breadcrumbEl.textContent = service.title;
    if (imageEl) imageEl.src = service.image;
    if (priceMainEl) priceMainEl.textContent = service.price;
    if (priceNoteEl) priceNoteEl.textContent = service.priceNote;

    // Update page title
    document.title = `${service.title} - Cloth`;

    // Update WhatsApp link
    const orderBtn = document.querySelector('.btn-order');
    if (orderBtn) {
        const waMessage = `Halo Cloth, saya tertarik dengan layanan ${service.title}`;
        orderBtn.href = `https://wa.me/6281234567890?text=${encodeURIComponent(waMessage)}`;
    }

});
