let timeout;

document.addEventListener('mousemove', (e) => {
    if (window.innerWidth <= 768) return;
    const scene = document.querySelector('.parallax-scene');
    const width = window.innerWidth;
    const height = window.innerHeight;
    const moveX = (e.clientX / width) * 2 - 1;
    const moveY = (e.clientY / height) * 2 - 1;
    const tilt = 10;
    scene.style.transform = `rotateY(${moveX * tilt}deg) rotateX(${-moveY * tilt}deg)`;
    clearTimeout(timeout);
    timeout = setTimeout(() => {
        scene.style.transform = 'rotateY(0deg) rotateX(0deg)';
    }, 1000);
});

document.addEventListener('mouseleave', () => {
    const scene = document.querySelector('.parallax-scene');
    scene.style.transform = 'rotateY(0deg) rotateX(0deg)';
});

function animateElement(element, startProps, endProps, duration) {
    const startTime = performance.now();
    const computedStyle = window.getComputedStyle(element);
    const transform = computedStyle.transform;
    let scale = 1;
    let translateZ = 0;
    if (transform !== 'none') {
        const matrix = transform.match(/matrix3d\((.+)\)/);
        if (matrix) {
            const values = matrix[1].split(',').map(Number);
            scale = Math.sqrt(values[0] * values[0] + values[1] * values[1]);
            translateZ = values[14];
        }
    }

    function step(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const ease = progress * (2 - progress);
        let transform = '';
        if (startProps.translateX !== undefined && endProps.translateX !== undefined) {
            const translateX = startProps.translateX + (endProps.translateX - startProps.translateX) * ease;
            transform += `translateX(${translateX}px) `;
        }
        if (startProps.translateY !== undefined && endProps.translateY !== undefined) {
            const translateY = startProps.translateY + (endProps.translateY - startProps.translateY) * ease;
            transform += `translateY(${translateY}px) `;
        }
        transform += `translateZ(${translateZ}px) scale(${scale})`;
        element.style.transform = transform;
        if (startProps.opacity !== undefined && endProps.opacity !== undefined) {
            element.style.opacity = startProps.opacity + (endProps.opacity - startProps.opacity) * progress;
        }
        if (progress < 1) {
            requestAnimationFrame(step);
        }
    }
    requestAnimationFrame(step);
}

window.addEventListener('load', () => {
    scaleToWidth();
    const technoImage = document.querySelector('.techno-image');
    const foreground = document.querySelector('.foreground');
    const nether = document.querySelector('.nether');
    const isMobile = window.innerWidth <= 1024;

    if (nether) {
        animateElement(nether, { opacity: 0 }, { opacity: 1 }, 1500);
    }
    if (technoImage) {
        const startProps = isMobile 
            ? { translateY: 300, opacity: 0 } 
            : { translateX: 200, opacity: 0 };
        const endProps = isMobile 
            ? { translateY: 0, opacity: 1 } 
            : { translateX: 0, opacity: 1 };
        animateElement(technoImage, startProps, endProps, 1500);
    }
    if (foreground) {
        animateElement(foreground, { translateY: 200, opacity: 0 }, { translateY: 0, opacity: 1 }, 1500);
    }
});
