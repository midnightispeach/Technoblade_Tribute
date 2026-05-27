document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('ashCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();
    class Particle {
        constructor(isInitial = false) {
            this.reset(isInitial);
        }
        reset(isInitial = false) {
            this.x = Math.random() * canvas.width;
            if (isInitial) {
                this.y = Math.random() * canvas.height;
            } else {
                this.y = canvas.height + 20;
            }
            this.size = Math.random() * 3 + 2;
            this.speedY = Math.random() * -1.0 - 0.2;
            this.speedX = Math.random() * 1.5 - 0.75;
            this.opacity = Math.random() * 0.4 + 0.1;
            this.spin = Math.random() * 0.2;
        }
        update() {
            this.y += this.speedY;
            this.x += this.speedX + Math.sin(this.y / 50) * 0.2;
            if (this.y < -20) {
                this.reset(false);
            }
        }
        draw() {
            ctx.fillStyle = `rgba(180, 180, 180, ${this.opacity})`;
            ctx.beginPath();
            ctx.rect(this.x, this.y, this.size, this.size);
            ctx.fill();
        }
    }
    function init() {
        particles = [];
        for (let i = 0; i < 120; i++) {
            particles.push(new Particle(true));
        }
    }
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }
    init();
    animate();
});
