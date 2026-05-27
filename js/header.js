document.addEventListener('DOMContentLoaded', () => {
    const authLink = document.querySelector('.nav-link.auth');
    if (authLink) {
        function updateAuthLink() {
            const nickname = localStorage.getItem('userNickname');
            if (nickname) {
                authLink.textContent = nickname;
                authLink.href = 'profile.html';
                authLink.onclick = null;
            } else {
                authLink.textContent = 'Авторизация';
                authLink.href = 'login.html';
            }
        }
        updateAuthLink();
    }

    const infoBtn = document.getElementById('infoBtn');
    const infoMenu = document.getElementById('infoMenu');
    if (infoBtn && infoMenu) {
        infoBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            infoMenu.classList.toggle('show');
        });
        document.addEventListener('click', (e) => {
            if (!infoBtn.contains(e.target) && !infoMenu.contains(e.target)) {
                infoMenu.classList.remove('show');
            }
        });
        infoMenu.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }
});
