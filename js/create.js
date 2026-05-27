document.addEventListener("DOMContentLoaded", () => {
    const fileInput = document.getElementById("fileInput");
    const uploadBlock = document.querySelector(".upload-block");
    const titleInput = document.getElementById("titleInput");
    const createBtn = document.getElementById("createBtn");
    const createPage = document.querySelector(".create-page");
    const currentUser = localStorage.getItem('userNickname');

    if (!currentUser) {
        uploadBlock.style.opacity = "0.5";
        uploadBlock.style.pointerEvents = "none";
        uploadBlock.title = "Требуется авторизация";
        document.querySelector(".upload-text").textContent = "Требуется авторизация для загрузки";
        createBtn.disabled = true;
        createBtn.style.opacity = "0.5";
        createBtn.textContent = "Недоступно";
        titleInput.disabled = true;
        titleInput.style.opacity = "0.5";
        titleInput.style.pointerEvents = "none";
        titleInput.style.background = "#2a2a2a";
        titleInput.placeholder = "Требуется авторизация";
        titleInput.title = "Войдите в аккаунт, чтобы вводить название";

        const warning = document.createElement("div");
        warning.style.color = "#FF5555";
        warning.style.fontFamily = "'Minecraft Rus', Arial, sans-serif";
        warning.style.fontSize = "24px";
        warning.style.textAlign = "center";
        warning.textContent = "Зарегистрируйтесь или войдите, чтобы загружать изображения!";
        
        if (createPage) {
            createPage.prepend(warning);
        } else {
            document.body.prepend(warning);
        }
        return;
    }

    uploadBlock.addEventListener("click", () => fileInput.click());

    fileInput.addEventListener("change", (e) => {
        if (e.target.files && e.target.files[0]) {
            const url = URL.createObjectURL(e.target.files[0]);
            uploadBlock.style.backgroundImage = `url(${url})`;
            uploadBlock.style.backgroundSize = "cover";
            uploadBlock.style.backgroundPosition = "center";
            document.querySelector(".upload-text").style.display = "none";
        }
    });

    createBtn.addEventListener("click", async () => {
        if (!fileInput.files || !fileInput.files[0]) return alert("Выберите файл");
        const formData = new FormData();
        formData.append("image", fileInput.files[0]);
        formData.append("title", titleInput.value.trim());
        formData.append("nickname", currentUser);
        try {
            const res = await fetch("/upload", {
                method: "POST",
                body: formData
            });
            const json = await res.json();
            alert(json.message);
            if (res.ok) location.href = "gallery.html";
        } catch (err) {
            alert("Ошибка загрузки");
        }
    });
});
