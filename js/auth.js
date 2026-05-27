document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('login-form') || document.getElementById('register-form');
    if (!form) return;
    const errorMessage = document.getElementById('error-message');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const isRegister = form.id === 'register-form';
        const email = form.querySelector('input[type="email"]').value.trim();
        const password = form.querySelector('input[type="password"]').value;
        const nickname = isRegister ? form.querySelector('input[type="text"]').value.trim() : null;

        if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(email)) {
            errorMessage.textContent = 'Некорректный email';
            return;
        }
        if (password.length < 6) {
            errorMessage.textContent = 'Пароль минимум 6 символов';
            return;
        }
        if (isRegister && nickname.length < 3) {
            errorMessage.textContent = 'Ник минимум 3 символа';
            return;
        }

        const data = isRegister ? { email, nickname, password } : { email, password };
        const endpoint = isRegister ? '/register' : '/login';

        try {
            const res = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            const json = await res.json();
            errorMessage.textContent = json.message;

            if (res.ok && !isRegister) {
                localStorage.setItem('userNickname', json.nickname);
                window.location.href = 'index.html';
            }
        } catch (err) {
            errorMessage.textContent = 'Ошибка сервера';
        }
    });
});

window.addEventListener('load', () => {
    const page = document.querySelector('.register-page') || document.querySelector('.login-page');
    if (page) setTimeout(() => page.classList.add('animate'), 200);
});