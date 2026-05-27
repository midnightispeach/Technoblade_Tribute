function scaleToWidth() {
    const desktop = document.querySelector('.desktop');
    if (!desktop) return;
    const isMobile = window.innerWidth <= 768;
    const BASE_WIDTH = isMobile ? 768 : 1920;

    desktop.style.transform = 'none';
    desktop.style.width = `${BASE_WIDTH}px`;
    desktop.style.height = 'auto';

    const contentHeight = desktop.scrollHeight;
    const availableWidth = document.documentElement.clientWidth;
    const finalScale = availableWidth / BASE_WIDTH;

    desktop.style.transform = `scale(${finalScale})`;
    desktop.style.transformOrigin = 'top left';

    const scaledContentHeight = contentHeight * finalScale;
    document.body.style.height = `${scaledContentHeight}px`;
    document.documentElement.style.height = `${scaledContentHeight}px`;
}

window.addEventListener('load', scaleToWidth);
window.addEventListener('resize', scaleToWidth);
scaleToWidth();
