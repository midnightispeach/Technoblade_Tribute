document.addEventListener("DOMContentLoaded", async () => {
    const textarea = document.getElementById("messageInput");
    const publishBtn = document.getElementById("publishBtn");
    const deleteBtn = document.getElementById("deleteBtn");
    const colorBoxes = document.querySelectorAll(".color-box");

    const currentUser = localStorage.getItem('userNickname');
    if (!currentUser) {
        alert("Требуется авторизация");
        location.href = "login.html";
        return;
    }

    let selectedColor = 'beige';

    colorBoxes.forEach(box => {
        box.addEventListener('click', () => {
            colorBoxes.forEach(b => b.classList.remove('selected'));
            box.classList.add('selected');
            selectedColor = box.dataset.color;
            textarea.style.backgroundColor = selectedColor === 'beige' ? '#E2C797' : '#CF7777';
        });
    });

    const res = await fetch(`/my-tribute?nickname=${currentUser}`);
    const tribute = await res.json();

    if (tribute) {
        textarea.value = tribute.Message;
        selectedColor = tribute.Color;
        colorBoxes.forEach(b => {
            b.classList.toggle('selected', b.dataset.color === selectedColor);
        });
        textarea.style.backgroundColor = selectedColor === 'beige' ? '#E2C797' : '#CF7777';
        deleteBtn.style.display = 'block';
    } else {
        deleteBtn.style.display = 'none';
    }

    publishBtn.onclick = async () => {
        const message = textarea.value.trim();
        if (!message) return alert("Напишите сообщение");
        await fetch('/tribute', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nickname: currentUser, message, color: selectedColor })
        });
        alert("Опубликовано!");
        location.href = "tribute.html";
    };

    deleteBtn.onclick = async () => {
        if (confirm("Удалить ваше пожелание?")) {
            await fetch(`/tribute?nickname=${currentUser}`, { method: 'DELETE' });
            alert("Удалено");
            location.href = "tribute.html";
        }
    };
});
