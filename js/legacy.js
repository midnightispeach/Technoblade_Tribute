document.addEventListener('DOMContentLoaded', () => {
    const quoteGroups = document.querySelectorAll('.group');

    quoteGroups.forEach(group => {
        group.style.transition = 'transform 0.3s ease, z-index 0.3s';
        group.addEventListener('mouseenter', () => {
            group.style.transform = 'scale(1.1)';
            group.style.zIndex = '100';
        });
        group.addEventListener('mouseleave', () => {
            group.style.transform = 'scale(1)';
            group.style.zIndex = '1';
        });
    });

    const memorialImg = document.querySelector('.memorial-image');
    if (memorialImg) {
        memorialImg.style.cursor = 'pointer';
        memorialImg.style.position = 'relative';
        memorialImg.style.transition = 'transform 0.3s ease';

        const darkenOverlay = document.createElement('div');
        darkenOverlay.style.cssText = `
            position: absolute;
            top: 0; left: 0; right: 0; bottom: 0;
            background: rgba(0, 0, 0, 0.5);
            opacity: 0;
            transition: opacity 0.3s ease;
            pointer-events: none;
            border-radius: inherit;
        `;

        const overlayText = document.createElement('div');
        overlayText.innerText = 'Перейти к посту';
        overlayText.style.cssText = `
            position: absolute;
            top: 50%; left: 50%;
            transform: translate(-50%, -50%);
            color: #FFFFFF !important;
            font-family: 'Minecraft Rus', Arial, sans-serif;
            font-size: 24px;
            opacity: 0;
            transition: opacity 0.3s ease;
            pointer-events: none;
            z-index: 2;
            text-shadow: 2px 2px 4px rgba(0,0,0,0.8);
        `;

        memorialImg.appendChild(darkenOverlay);
        memorialImg.appendChild(overlayText);

        memorialImg.addEventListener('mouseenter', () => {
            memorialImg.style.transform = 'scale(1.05)';
            darkenOverlay.style.opacity = '1';
            overlayText.style.opacity = '1';
        });
        memorialImg.addEventListener('mouseleave', () => {
            memorialImg.style.transform = 'scale(1)';
            darkenOverlay.style.opacity = '0';
            overlayText.style.opacity = '0';
        });
        memorialImg.addEventListener('click', () => {
            window.open('https://hypixel.net/threads/in-memoriam-technoblade.5007404/', '_blank');
        });
    }

    const sections = document.querySelectorAll('.legacy-section');
    const observerOptions = { threshold: 0.1 };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(100px)';
        section.style.transition = 'all 0.8s ease-out';
        observer.observe(section);
    });
});
