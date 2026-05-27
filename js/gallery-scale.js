document.addEventListener('DOMContentLoaded', () => {
    if (!document.querySelector('.gallery-page')) return;

    function getScrollbarWidth() {
        return window.innerWidth - document.documentElement.clientWidth;
    }

    function scaleGallery() {
        const desktop = document.querySelector('.desktop');
        const scaler = document.querySelector('.scaler');
        if (!desktop) return;

        const isMobile = window.innerWidth <= 768;
        const BASE_WIDTH = isMobile ? 768 : 1920;

        desktop.style.transform = 'none';
        desktop.style.width = `${BASE_WIDTH}px`;
        desktop.style.height = 'auto';

        const availableWidth = document.documentElement.clientWidth;
        const scaleValue = availableWidth / BASE_WIDTH;

        desktop.style.transform = `scale(${scaleValue})`;
        desktop.style.transformOrigin = 'top left';

        const finalRect = desktop.getBoundingClientRect();
        const finalScaledHeight = finalRect.height;

        if (scaler) {
            scaler.style.width = `${availableWidth}px`;
            scaler.style.height = `${finalScaledHeight}px`;
        }

        document.body.style.height = `${finalScaledHeight}px`;
        document.documentElement.style.height = `${finalScaledHeight}px`;
    }

    window.addEventListener('load', scaleGallery);
    window.addEventListener('resize', scaleGallery);

    const observer = new MutationObserver(() => {
        setTimeout(scaleGallery, 50);
    });

    const grid = document.querySelector('.gallery-grid');
    if (grid) observer.observe(grid, { childList: true, subtree: true });

    scaleGallery();
});
