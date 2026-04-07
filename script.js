document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.site-header');
    const heroSection = document.querySelector('.hero-section');
    const mainImage = document.getElementById('mainImage');
    const zoomArea = document.getElementById('zoom-area');
    const zoomLens = document.querySelector('.zoom-lens');
    const thumbnails = document.querySelectorAll('.thumb');

    if (heroSection && header) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) {
                    header.classList.add('sticky-active');
                } else {
                    header.classList.remove('sticky-active');
                }
            });
        }, {
            threshold: 0,
            rootMargin: '-90px 0px 0px 0px'
        });

        observer.observe(heroSection);
    }

    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', () => {
            thumbnails.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');

            const imageSrc = thumb.dataset.image;
            if (imageSrc) {
                mainImage.src = imageSrc;
            }
        });
    });

    const updateZoom = (e) => {
        if (!zoomLens || !zoomArea || !mainImage) return;

        const rect = zoomArea.getBoundingClientRect();
        let x = e.clientX - rect.left;
        let y = e.clientY - rect.top;

        if (x < 0) x = 0;
        if (y < 0) y = 0;
        if (x > rect.width) x = rect.width;
        if (y > rect.height) y = rect.height;

        const xPercent = (x / rect.width) * 100;
        const yPercent = (y / rect.height) * 100;

        zoomLens.style.left = `${x}px`;
        zoomLens.style.top = `${y}px`;
        zoomLens.style.display = 'block';

        mainImage.style.transformOrigin = `${xPercent}% ${yPercent}%`;
        mainImage.style.transform = 'scale(1.95)';
    };

    if (zoomArea && zoomLens) {
        zoomArea.addEventListener('mousemove', updateZoom);
        zoomArea.addEventListener('mouseenter', () => {
            zoomLens.style.display = 'block';
        });
        zoomArea.addEventListener('mouseleave', () => {
            zoomLens.style.display = 'none';
            if (mainImage) mainImage.style.transform = 'scale(1)';
        });
    }
});

