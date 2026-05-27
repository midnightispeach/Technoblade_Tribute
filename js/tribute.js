document.addEventListener("DOMContentLoaded", async () => {
    const list = document.getElementById("tributesList");
    const createBtn = document.getElementById("createBtn");
    const currentUser = localStorage.getItem('userNickname');

    if (!currentUser) {
        createBtn.disabled = true;
        createBtn.textContent = "Требуется авторизация";
        createBtn.style.opacity = "0.5";
    } else {
        createBtn.onclick = () => location.href = "create-tribute.html";
    }

    async function loadTributes() {
        try {
            const res = await fetch('/tributes');
            const tributes = await res.json();

            list.innerHTML = "";
            tributes.forEach((t, i) => {
                const item = document.createElement("div");
                item.className = "tribute-item";

                const months = ["января","февраля","марта","апреля","мая","июня","июля","августа","сентября","октября","ноября","декабря"];
                const dateStr = t.CreatedAt.split('T')[0];
                const [year, month, day] = dateStr.split('-');
                const formattedDate = `${parseInt(day)} ${months[parseInt(month)-1]}, ${year}`;

                item.innerHTML = `
                    <div class="tribute-nick">${t.AuthorNickname}</div>
                    <div class="tribute-bubble ${t.Color === 'pink' ? 'pink' : ''}">
                        <div class="tribute-date">Число : ${formattedDate}</div>
                        <div class="tribute-message">${t.Message.replace(/\n/g, '<br>')}</div>
                    </div>
                `;
                list.appendChild(item);

                setTimeout(() => item.classList.add("show"), 100 * i);
            });
        } catch (err) {
            console.error(err);
        }
    }

    loadTributes();
});