document.addEventListener("DOMContentLoaded", () => {
    const currentNickSpan = document.getElementById("currentNick");
    const newNickInput = document.getElementById("newNick");
    const changeBtn = document.getElementById("changeBtn");
    const logoutBtn = document.getElementById("logoutBtn");
    const message = document.getElementById("message");

    const nickname = localStorage.getItem('userNickname');
    if (!nickname) {
        location.href = "login.html";
        return;
    }

    currentNickSpan.textContent = nickname;

    changeBtn.onclick = async () => {
        const newNick = newNickInput.value.trim();
        if (!newNick || newNick.length < 3) {
            message.textContent = "Ник минимум 3 символа";
            return;
        }
        if (newNick === nickname) {
            message.textContent = "Ник не изменился";
            return;
        }

        try {
            const res = await fetch('/change-nickname', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ oldNickname: nickname, newNickname: newNick })
            });
            const json = await res.json();
            message.textContent = json.message;

            if (res.ok) {
                localStorage.setItem('userNickname', newNick);
                setTimeout(() => location.href = "index.html", 1000);
            }
        } catch (err) {
            message.textContent = "Ошибка сервера";
        }
    };

    logoutBtn.onclick = () => {
        localStorage.removeItem('userNickname');
        location.href = "index.html";
    };
});