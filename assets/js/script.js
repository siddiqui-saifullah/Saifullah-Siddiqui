document.addEventListener('DOMContentLoaded', () => {
    // --- 1. HEADER SCROLL EFFECT ---
    const header = document.querySelector('.main-header');
    if (header) {
        const onScroll = () => {
            header.classList.toggle('scrolled', window.scrollY > 50);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
    }

    // --- 2. SUBTLE AMBIENT CURSOR GLOW (fine-pointer desktop only) ---
    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cursorGlow = document.querySelector('.cursor-glow');

    if (cursorGlow && isFinePointer && !prefersReducedMotion) {
        document.addEventListener('mousemove', e => {
            cursorGlow.style.left = `${e.clientX}px`;
            cursorGlow.style.top = `${e.clientY}px`;
            cursorGlow.classList.remove('hidden');
        }, { passive: true });

        document.addEventListener('mouseleave', () => {
            cursorGlow.classList.add('hidden');
        });
    } else if (cursorGlow) {
        cursorGlow.style.display = 'none';
    }

    // --- 3. PROJECT PREVIEW HOVER EFFECT (homepage) ---
    const projectItems = document.querySelectorAll('.project-item[data-image]');
    const projectPreview = document.querySelector('.project-preview');

    if (projectPreview && isFinePointer) {
        document.addEventListener('mouseleave', () => {
            projectPreview.classList.remove('visible');
        });

        projectItems.forEach(item => {
            const previewImage = item.dataset.image;
            if (!previewImage) return;

            item.addEventListener('mousemove', e => {
                if (projectPreview.getAttribute('src') !== previewImage) {
                    projectPreview.src = previewImage;
                }
                projectPreview.classList.add('visible');
                projectPreview.style.left = `${e.clientX}px`;
                projectPreview.style.top = `${e.clientY}px`;
            });

            item.addEventListener('mouseleave', () => {
                projectPreview.classList.remove('visible');
            });
        });
    }

    // --- 4. INITIALIZE FEATHER ICONS ---
    if (typeof feather !== 'undefined') {
        feather.replace();
    }
});
