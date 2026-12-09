const STATUS_LABEL = {
  concluido: "Concluído",
  academico: "Acadêmico",
  andamento: "Em andamento"
};

const TAB_HINT = {
  atual: "O que está em evolução agora.",
  proximos: "Vagas abertas. Quando houver um produto novo, ele entra aqui.",
  estudos: "Reservado para PIM, curso ou exercício com código próprio."
};

const tabs = document.querySelectorAll("[data-tab]");
const list = document.getElementById("project-list");
const empty = document.getElementById("empty-state");
const hint = document.getElementById("tab-hint");
const featuredRoot = document.getElementById("featured-spotlight");

let activeTab = "atual";
let openId = null;

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function statusTags(project) {
  return project.status
    .map((status) => `<span class="tag tag-${status}">${STATUS_LABEL[status]}</span>`)
    .join("");
}

function stackChips(stack, limit = 5) {
  const shown = stack.slice(0, limit);
  const extra = stack.length > limit ? `<span class="stack-chip">+${stack.length - limit}</span>` : "";
  return shown.map((item) => `<span class="stack-chip">${escapeHtml(item)}</span>`).join("") + extra;
}

function shortSummary(text, max = 120) {
  if (text.length <= max) return text;
  return `${text.slice(0, max).trim()}…`;
}

function highlightsList(items, limit = 2) {
  return items
    .slice(0, limit)
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");
}

function setProjectOpen(article, open) {
  article.classList.toggle("is-open", open);
  const button = article.querySelector(".case-toggle");
  const panel = article.querySelector(".project-details-wrap");
  if (!button || !panel) return;
  button.setAttribute("aria-expanded", String(open));
  panel.setAttribute("aria-hidden", String(!open));
  button.textContent = open ? "▲ Menos" : "▼ Detalhes";
}

function featuredProject() {
  return PROJECTS.find((p) => p.id === SITE.featuredId);
}

function renderFeatured() {
  if (!featuredRoot) return;
  const project = featuredProject();
  if (!project) {
    featuredRoot.hidden = true;
    return;
  }

  const repo = project.links[0];
  const demo =
    SITE.clickdeskDemo &&
    `<a class="chip-link" href="${escapeHtml(SITE.clickdeskDemo)}" target="_blank" rel="noopener noreferrer">Ver demo</a>`;

  featuredRoot.hidden = false;
  featuredRoot.innerHTML = `
    <article class="spotlight spotlight-clickdesk" aria-labelledby="spotlight-title">
      <div class="spotlight-visual">
        <img src="${escapeHtml(SITE.clickdeskImage)}" alt="Tela de login do ClickDesk" width="1280" height="800" decoding="async">
      </div>
      <div class="spotlight-body">
        <p class="spotlight-label">Projeto em destaque</p>
        <div class="spotlight-brand">
          <img src="assets/clickdesk-logo.jpeg" alt="" width="40" height="40">
          <h3 id="spotlight-title">${escapeHtml(project.title)}</h3>
        </div>
        <p class="spotlight-kicker">${escapeHtml(project.kicker)}</p>
        <p class="spotlight-scope">${escapeHtml(project.scope)}</p>
        <ul class="spotlight-highlights">
          ${project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
        </ul>
        <div class="stack-chips">${stackChips(project.stack, 6)}</div>
        <div class="row spotlight-actions">
          <a class="btn btn-clickdesk" href="${escapeHtml(repo.href)}" target="_blank" rel="noopener noreferrer">↗ ${escapeHtml(repo.label)}</a>
          ${demo || ""}
          <a class="chip-link chip-clickdesk" href="#projetos">Ver abas</a>
        </div>
      </div>
    </article>
  `;
}

function placeholderCard(project, index) {
  return `
    <article class="project project-slot" data-id="${project.id}" id="case-${project.id}" style="--stagger: ${index * 0.06}s">
      <p class="slot-mark">Em aberto</p>
      <div class="project-head">
        <h3>${escapeHtml(project.title)}</h3>
        <div class="card-tags"><span class="tag">Reservado</span></div>
      </div>
      <p class="project-kicker">${escapeHtml(project.kicker)}</p>
      <p class="project-summary">${escapeHtml(project.summary)}</p>
    </article>
  `;
}

function projectCard(project, index) {
  const open = project.id === openId;
  const repo = project.links && project.links[0];
  const highlights = project.highlights || [];
  return `
    <article class="project${open ? " is-open" : ""}${project.id === SITE.featuredId ? " project-featured-card" : ""}" data-id="${project.id}" id="case-${project.id}" style="--stagger: ${index * 0.06}s">
      <div class="project-head">
        <h3>${escapeHtml(project.title)}</h3>
        <div class="card-tags">${statusTags(project)}</div>
      </div>
      <p class="project-kicker">${escapeHtml(project.year)} · ${escapeHtml(project.role)}</p>
      ${project.scope ? `<p class="project-scope">${escapeHtml(project.scope)}</p>` : ""}
      <p class="project-summary">${escapeHtml(shortSummary(project.summary))}</p>
      ${
        highlights.length
          ? `<ul class="project-highlights" aria-label="Destaques">${highlightsList(highlights)}</ul>`
          : ""
      }
      ${project.stack && project.stack.length ? `<div class="stack-chips">${stackChips(project.stack)}</div>` : ""}
      ${
        project.points && project.points.length
          ? `<div class="project-details-wrap" id="panel-${project.id}" aria-hidden="${open ? "false" : "true"}">
            <div class="project-details-inner">
              <div class="project-details">
                <ul>
                  ${project.points.slice(0, 3).map((point) => `<li>${escapeHtml(point)}</li>`).join("")}
                </ul>
                ${project.meta ? `<p class="meta">${escapeHtml(project.meta)}</p>` : ""}
              </div>
            </div>
          </div>`
          : ""
      }
      <div class="project-links">
        ${
          project.points && project.points.length
            ? `<button class="text-btn case-toggle" type="button" aria-expanded="${open}" aria-controls="panel-${project.id}">
              ${open ? "▲ Menos" : "▼ Detalhes"}
            </button>`
            : ""
        }
        ${
          repo
            ? `<a href="${escapeHtml(repo.href)}" target="_blank" rel="noopener noreferrer">↗ ${escapeHtml(repo.label)}</a>`
            : ""
        }
      </div>
    </article>
  `;
}

function render() {
  const visible = PROJECTS.filter((project) => (project.tab || "atual") === activeTab);

  if (hint) hint.textContent = TAB_HINT[activeTab] || "";

  if (openId && !visible.some((project) => project.id === openId)) {
    openId = null;
  }

  list.classList.add("is-refreshing");
  list.innerHTML = visible
    .map((project, index) =>
      project.placeholder ? placeholderCard(project, index) : projectCard(project, index)
    )
    .join("");

  empty.hidden = visible.length > 0;
  list.setAttribute("aria-labelledby", `tab-${activeTab}`);
  requestAnimationFrame(() => list.classList.remove("is-refreshing"));
}

function setupLinksAndMeta() {
  const mailto = interviewMailto();
  document.querySelectorAll("[data-mailto-interview]").forEach((link) => {
    link.href = mailto;
  });

  const cv = document.getElementById("cv-link");
  if (cv) {
    cv.href = SITE.cvPdf;
    cv.setAttribute("download", "");
  }

  const footerYear = document.getElementById("footer-year");
  if (footerYear) footerYear.textContent = String(new Date().getFullYear());

  const base = SITE.url.replace(/\/$/, "");
  const ogImage = base ? `${base}/${SITE.ogImage.replace(/^\//, "")}` : SITE.ogImage;
  const canonical = base || "";
  const setMeta = (selector, value) => {
    const el = document.querySelector(selector);
    if (el && value) el.setAttribute("content", value);
  };
  setMeta('meta[property="og:image"]', ogImage);
  setMeta('meta[name="twitter:image"]', ogImage);
  if (canonical) {
    setMeta('meta[property="og:url"]', canonical);
    const link = document.querySelector('link[rel="canonical"]');
    if (link) link.href = canonical;
  }
}

if (list) {
  list.addEventListener("click", (event) => {
    const button = event.target.closest(".case-toggle");
    if (!button) return;

    const article = button.closest(".project");
    if (!article) return;

    const willOpen = !article.classList.contains("is-open");

    if (willOpen) {
      list.querySelectorAll(".project.is-open").forEach((item) => {
        if (item !== article) setProjectOpen(item, false);
      });
    }

    setProjectOpen(article, willOpen);
    openId = willOpen ? article.dataset.id : null;
  });
}

tabs.forEach((button) => {
  button.addEventListener("click", () => {
    activeTab = button.dataset.tab;
    tabs.forEach((item) => {
      item.setAttribute("aria-selected", String(item === button));
    });
    openId = null;
    render();
  });
});

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!prefersReducedMotion) {
  const revealEls = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  revealEls.forEach((el) => observer.observe(el));
} else {
  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
}

renderFeatured();
setupLinksAndMeta();
render();