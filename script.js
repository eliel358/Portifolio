let currentSlideIndex = 0;
let currentModalPhotos = [];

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

    const tagsHtml = proj.tags.map(t => `<span class="tag">${t}</span>`).join("");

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

function renderYouTubeSection() {
    const yt = PORTFOLIO_DATA.youtube;
    if (!yt) return;

    const titleEl = document.getElementById("youtube-title");
    const descEl = document.getElementById("youtube-desc");
    const channelLinkEl = document.getElementById("youtube-channel-link");
    const videosContainer = document.getElementById("youtube-videos-container");

    if (titleEl && yt.titulo) titleEl.textContent = yt.titulo;
    if (descEl && yt.descricao) descEl.textContent = yt.descricao;
    if (channelLinkEl && yt.canalUrl) {
        channelLinkEl.href = yt.canalUrl;
        channelLinkEl.textContent = yt.textoBotaoCanal || "Acessar Canal no YouTube ↗";
    }

    if (!videosContainer) return;
    videosContainer.innerHTML = "";

    (yt.videos || []).forEach(video => {
        const card = document.createElement("div");
        card.className = "card video-card";

        const hasEmbedId = Boolean(video.videoId && video.videoId.trim() !== "");
        const thumbUrl = hasEmbedId
            ? `https://img.youtube.com/vi/${video.videoId.trim()}/hqdefault.jpg`
            : "";

        const mediaHtml = hasEmbedId
            ? `<div class="video-embed">
                <iframe
                    src="https://www.youtube.com/embed/${video.videoId.trim()}"
                    title="${video.titulo}"
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                ></iframe>
               </div>`
            : `<div class="video-placeholder">
                <span>YOUTUBE // VÍDEO</span>
               </div>`;

        const watchUrl = video.url || (hasEmbedId ? `https://www.youtube.com/watch?v=${video.videoId.trim()}` : yt.canalUrl);

        card.innerHTML = `
            <div>
                ${mediaHtml}
                <h3>${video.titulo}</h3>
                <p>${video.descricao}</p>
            </div>
            <a href="${watchUrl}" target="_blank" rel="noopener noreferrer" class="card-link">Assistir no YouTube ↗</a>
        `;

        if (thumbUrl && !hasEmbedId) {
            const img = document.createElement("img");
            img.src = thumbUrl;
            img.alt = video.titulo;
        }

        videosContainer.appendChild(card);
    });
}

function renderPortfolio() {
    document.getElementById("nav-logo").textContent = PORTFOLIO_DATA.perfil.logo;
    document.getElementById("hero-name").textContent = PORTFOLIO_DATA.perfil.nome;
    document.getElementById("hero-bio").textContent = PORTFOLIO_DATA.perfil.bio;
    document.getElementById("footer-text").textContent = PORTFOLIO_DATA.perfil.rodape;

    const heroActions = document.getElementById("hero-actions");
    heroActions.innerHTML = "";
    PORTFOLIO_DATA.perfil.botoesHero.forEach(btn => {
        const a = document.createElement("a");
        a.href = btn.link;
        a.textContent = btn.texto;
        a.className = btn.primario ? "btn btn-primary" : "btn btn-outline";
        heroActions.appendChild(a);
    });

    const projectsContainer = document.getElementById("projects-container");
    projectsContainer.innerHTML = "";
    const projetosDestaque = PORTFOLIO_DATA.projetos.filter(p => p.destaque !== false);

    projetosDestaque.forEach((proj) => {
        const originalIndex = PORTFOLIO_DATA.projetos.indexOf(proj);
        const card = document.createElement("div");
        card.className = "card";
        card.setAttribute("role", "button");
        card.setAttribute("tabindex", "0");
        const tagsHtml = proj.tags.map(t => `<span class="tag">${t}</span>`).join("");
        const pageAnchor = proj.id ? `#${proj.id}` : "";
        card.innerHTML = `
            <div>
                <h3>${proj.titulo}</h3>
                <p>${proj.descricao}</p>
                <div class="tags">${tagsHtml}</div>
            </div>
            <div class="card-footer-links">
                <button type="button" class="card-link">${proj.linkTexto}</button>
                <a href="projetos.html${pageAnchor}" class="card-link" onclick="event.stopPropagation()">Página completa ↗</a>
            </div>
        `;

        card.addEventListener("click", () => openProjectModal(originalIndex));
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openProjectModal(originalIndex);
            }
        });

        projectsContainer.appendChild(card);
    });

    renderYouTubeSection();

    const expContainer = document.getElementById("experience-container");
    expContainer.innerHTML = "";
    PORTFOLIO_DATA.experiencias.forEach(exp => {
        const item = document.createElement("div");
        item.innerHTML = `
            <div class="item-header">
                <span class="item-title">${exp.cargo}</span>
                <span class="item-date">${exp.periodo}</span>
            </div>
            <div class="item-subtitle">${exp.instituicao}</div>
            <p class="item-desc">${exp.descricao}</p>
        `;
        expContainer.appendChild(item);
    });

    const eduContainer = document.getElementById("education-container");
    eduContainer.innerHTML = "";
    PORTFOLIO_DATA.formacoes.forEach(edu => {
        const item = document.createElement("div");
        item.innerHTML = `
            <div class="item-header">
                <span class="item-title">${edu.curso}</span>
                <span class="item-date">${edu.periodo}</span>
            </div>
            <div class="item-subtitle">${edu.instituicao}</div>
            <p class="item-desc">${edu.descricao}</p>
        `;
        eduContainer.appendChild(item);
    });

    const skillsContainer = document.getElementById("skills-container");
    skillsContainer.innerHTML = "";
    PORTFOLIO_DATA.habilidades.forEach(skill => {
        const group = document.createElement("div");
        group.className = "skill-group";
        group.innerHTML = `
            <h4>${skill.categoria}</h4>
            <p>${skill.itens}</p>
        `;
        skillsContainer.appendChild(group);
    });

    const contactContainer = document.getElementById("contact-container");
    contactContainer.innerHTML = "";
    PORTFOLIO_DATA.contatos.forEach(c => {
        const link = document.createElement("a");
        link.href = c.url;
        link.className = "contact-link";
        link.textContent = `${c.label}: ${c.valor}`;
        if (c.url.startsWith("http")) {
            link.target = "_blank";
            link.rel = "noopener noreferrer";
        }
        contactContainer.appendChild(link);
    });
}

// Eventos da Janela Modal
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

// Alternar Tema
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme) {
    document.documentElement.setAttribute("data-theme", savedTheme);
}

const themeBtn = document.getElementById("theme-toggle");
themeBtn.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("portfolio-theme", next);
});

renderPortfolio();