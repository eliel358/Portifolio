let currentSlideIndex = 0;
let currentModalPhotos = [];

function initTheme() {
    const savedTheme = localStorage.getItem("portfolio-theme");
    if (savedTheme) {
        document.documentElement.setAttribute("data-theme", savedTheme);
    }

    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
        themeBtn.addEventListener("click", () => {
            const current = document.documentElement.getAttribute("data-theme");
            const next = current === "dark" ? "light" : "dark";
            document.documentElement.setAttribute("data-theme", next);
            localStorage.setItem("portfolio-theme", next);
        });
    }
}

function updateCarousel() {
    const track = document.getElementById("carousel-track");
    const caption = document.getElementById("carousel-caption");
    const counter = document.getElementById("carousel-counter");
    const dots = document.querySelectorAll(".carousel-dot");

    if (!track || currentModalPhotos.length === 0) return;

    track.style.transform = `translateX(-${currentSlideIndex * 100}%)`;

    const fotoAtual = currentModalPhotos[currentSlideIndex];
    if (caption) caption.textContent = fotoAtual.legenda || "";
    if (counter) counter.textContent = `${currentSlideIndex + 1} / ${currentModalPhotos.length}`;

    dots.forEach((dot, idx) => {
        dot.classList.toggle("active", idx === currentSlideIndex);
    });
}

function goToSlide(index) {
    const total = currentModalPhotos.length;
    if (total === 0) return;
    currentSlideIndex = (index + total) % total;
    updateCarousel();
}

function openProjectModal(index) {
    const proj = PORTFOLIO_DATA.projetos[index];
    if (!proj) return;

    const modal = document.getElementById("project-modal");
    const modalContent = document.getElementById("modal-content");
    const modalTabLabel = document.getElementById("modal-tab-label");

    modalTabLabel.textContent = `PROJETO // 0${index + 1}`;
    currentModalPhotos = Array.isArray(proj.fotos) ? proj.fotos : [];
    currentSlideIndex = 0;

    const tagsHtml = (proj.tags || []).map(t => `<span class="tag">${t}</span>`).join("");

    const hasMultiplePhotos = currentModalPhotos.length > 1;
    const carouselHtml = currentModalPhotos.length > 0
        ? `<div class="carousel">
            <div class="carousel-viewport">
                <div class="carousel-track" id="carousel-track">
                    ${currentModalPhotos.map((foto, i) => `
                        <div class="carousel-slide">
                            <img src="${foto.url}" alt="${foto.legenda || `Foto ${i + 1}`}">
                        </div>
                    `).join("")}
                </div>
                ${hasMultiplePhotos ? `
                    <button type="button" class="carousel-btn prev" id="carousel-prev" aria-label="Foto anterior">←</button>
                    <button type="button" class="carousel-btn next" id="carousel-next" aria-label="Próxima foto">→</button>
                ` : ""}
            </div>
            <div class="carousel-footer">
                <span id="carousel-caption">${currentModalPhotos[0].legenda || ""}</span>
                <div class="carousel-controls">
                    ${hasMultiplePhotos ? `
                        <div class="carousel-dots" id="carousel-dots">
                            ${currentModalPhotos.map((_, i) => `
                                <button type="button" class="carousel-dot ${i === 0 ? "active" : ""}" data-slide="${i}" aria-label="Ir para foto ${i + 1}"></button>
                            `).join("")}
                        </div>
                    ` : ""}
                    <span id="carousel-counter">1 / ${currentModalPhotos.length}</span>
                </div>
            </div>
           </div>`
        : "";

    const specsHtml = (proj.Aprendizados && proj.Aprendizados.length > 0)
        ? `<div class="modal-specs">
            <h4>Principais aprendizados:</h4>
            <ul>
                ${proj.Aprendizados.map(item => `<li>${item}</li>`).join("")}
            </ul>
           </div>`
        : "";

    const externalBtnHtml = proj.linkExternoUrl
        ? `<a href="${proj.linkExternoUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${proj.linkExternoTexto || "Acessar Repositório"} ↗</a>`
        : "";

    modalContent.innerHTML = `
        <h2 id="modal-title">${proj.titulo}</h2>
        <div class="tags">${tagsHtml}</div>
        ${carouselHtml}
        <p class="modal-details-text">${proj.detalhesCompletos || proj.descricao}</p>
        ${specsHtml}
        ${externalBtnHtml}
    `;

    const prevBtn = document.getElementById("carousel-prev");
    const nextBtn = document.getElementById("carousel-next");
    const dotsContainer = document.getElementById("carousel-dots");

    if (prevBtn) prevBtn.addEventListener("click", () => goToSlide(currentSlideIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => goToSlide(currentSlideIndex + 1));
    if (dotsContainer) {
        dotsContainer.addEventListener("click", (e) => {
            const btn = e.target.closest(".carousel-dot");
            if (btn) goToSlide(Number(btn.dataset.slide));
        });
    }

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closeProjectModal() {
    const modal = document.getElementById("project-modal");
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    currentModalPhotos = [];
    currentSlideIndex = 0;
}

function renderProjectsCards() {
    document.getElementById("nav-logo").textContent = PORTFOLIO_DATA.perfil.logo;
    document.getElementById("footer-text").textContent = PORTFOLIO_DATA.perfil.rodape;

    const container = document.getElementById("projects-container");
    container.innerHTML = "";

    PORTFOLIO_DATA.projetos.forEach((proj, index) => {
        const card = document.createElement("div");
        card.className = "card";
        card.setAttribute("role", "button");
        card.setAttribute("tabindex", "0");
        const tagsHtml = (proj.tags || []).map(t => `<span class="tag">${t}</span>`).join("");

        card.innerHTML = `
            <div>
                <h3>${proj.titulo}</h3>
                <p>${proj.descricao}</p>
                <div class="tags">${tagsHtml}</div>
            </div>
            <button type="button" class="card-link">${proj.linkTexto || "Detalhes do Projeto →"}</button>
        `;

        card.addEventListener("click", () => openProjectModal(index));
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openProjectModal(index);
            }
        });

        container.appendChild(card);
    });

    if (window.location.hash) {
        const targetId = window.location.hash.replace("#", "");
        const matchIndex = PORTFOLIO_DATA.projetos.findIndex(p => p.id === targetId);
        if (matchIndex !== -1) {
            openProjectModal(matchIndex);
        }
    }
}

document.getElementById("modal-close-btn").addEventListener("click", closeProjectModal);
document.getElementById("project-modal").addEventListener("click", (e) => {
    if (e.target.id === "project-modal") {
        closeProjectModal();
    }
});
document.addEventListener("keydown", (e) => {
    const modalOpen = document.getElementById("project-modal").classList.contains("active");
    if (!modalOpen) return;

    if (e.key === "Escape") {
        closeProjectModal();
    } else if (e.key === "ArrowLeft" && currentModalPhotos.length > 1) {
        goToSlide(currentSlideIndex - 1);
    } else if (e.key === "ArrowRight" && currentModalPhotos.length > 1) {
        goToSlide(currentSlideIndex + 1);
    }
});

initTheme();
renderProjectsCards();