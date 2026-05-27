document.addEventListener("DOMContentLoaded", () => {
    const gallery = document.getElementById("gallery");
    const modal = document.getElementById("modal");
    const modalTitle = document.getElementById("modalTitle");
    const modalImage = document.getElementById("modalImage");
    const modalAuthor = document.getElementById("modalAuthor");
    const closeModal = document.getElementById("closeModal");
    const deleteBtn = document.getElementById("deleteBtn");
    const saveBtn = document.getElementById("saveBtn");
    const searchInput = document.getElementById("searchInput");

    let pictures = [];
    let currentId = null;
    const currentUser = localStorage.getItem('userNickname');

    async function loadPictures(nick = "") {
        const res = await fetch(`/pictures?nickname=${encodeURIComponent(nick)}`);
        pictures = await res.json();
        renderGallery();
    }

    function renderGallery() {
        gallery.innerHTML = "";
        const shuffledPictures = [...pictures].sort(() => Math.random() - 0.5);
        shuffledPictures.forEach(pic => {
            const item = document.createElement("div");
            item.className = "gallery-item";
            const img = document.createElement("img");
            img.src = pic.FilePath;
            img.onclick = () => openModal(pic);
            item.appendChild(img);
            gallery.appendChild(item);
        });
        animateItems();
    }

    function openModal(pic) {
        currentId = pic.Id;
        modalTitle.textContent = pic.Title ? pic.Title : "";
        modalImage.src = pic.FilePath;
        modalAuthor.textContent = `Автор: ${pic.AuthorNickname}`;
        deleteBtn.style.display = (pic.AuthorNickname === currentUser) ? 'block' : 'none';
        modal.style.display = "flex";
    }

    closeModal.onclick = () => modal.style.display = "none";
    window.onclick = (e) => {
        if (e.target === modal) modal.style.display = "none";
    };

    deleteBtn.onclick = async () => {
        if (confirm('Удалить изображение?')) {
            await fetch(`/delete/${currentId}`, { method: 'DELETE' });
            modal.style.display = "none";
            loadPictures(searchInput.value.trim());
        }
    };

    saveBtn.onclick = () => {
        const a = document.createElement('a');
        a.href = modalImage.src;
        a.download = modalTitle.textContent || 'image';
        a.click();
    };

    searchInput.addEventListener('input', () => loadPictures(searchInput.value.trim()));

    loadPictures();
});

function animateItems() {
    const items = document.querySelectorAll('.gallery-item');
    items.forEach((item, i) => setTimeout(() => item.classList.add('show'), 100 * i));
}

window.addEventListener('load', () => {
    document.querySelector('.top-bar').classList.add('show');
});