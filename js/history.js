document.addEventListener('DOMContentLoaded', function() {
    const page = document.querySelector('.history-page');
    const layer1 = document.querySelector('.background-layer1');
    const layer2 = document.querySelector('.background-layer2');

    if (!page || !layer1 || !layer2) return;

    setTimeout(() => {
        page.classList.add('animate');
    }, 200);

    setTimeout(() => {
        page.classList.add('slideshow-ready');
        startSlideshow();
    }, 2000);

    function startSlideshow() {
        let isLayer1Active = true;
        setInterval(() => {
            if (isLayer1Active) {
                layer1.style.opacity = 0;
                layer2.style.opacity = 1;
            } else {
                layer1.style.opacity = 1;
                layer2.style.opacity = 0;
            }
            isLayer1Active = !isLayer1Active;
        }, 6000);
    }
});
