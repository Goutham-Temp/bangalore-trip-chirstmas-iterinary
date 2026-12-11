document.addEventListener("DOMContentLoaded", initializeApp);

function initializeApp() {
  renderHero();
  renderNavigation();
  renderOverview();
  renderDays();
  renderInstagram();
  renderFooter();
  setupPrintButton();
}

function renderHero() {
  document.querySelector(".hero").style.setProperty("--hero-image", `url("${HERO_IMAGE}")`);
  setText("hero-title", TRIP.title);
  setText("hero-dates", TRIP.dates);
  setText("hero-base", `📍 Base: ${TRIP.base}`);
  setText("hero-location", `✦ ${TRIP.location}`);
  setText("hero-description", TRIP.description);
}

function renderNavigation() {
  const links = [
    { label: "Overview", href: "#overview" },
    ...TRIP.days.map((day) => ({ label: day.label, href: `#${day.id}` })),
    { label: "Videos", href: "#videos" }
  ];
  document.querySelector("#navigation").innerHTML = links.map((link) => `
    <a class="nav-link" href="${link.href}">${link.label}</a>
  `).join("");
}

function renderOverview() {
  setText("overview-text", TRIP.overview);
  document.querySelector("#overview-grid").innerHTML = TRIP.stats.map((stat) => `
    <article class="stat-card">
      <strong>${escapeHtml(stat.value)}</strong>
      <span>${escapeHtml(stat.label)}</span>
    </article>
  `).join("");
  document.querySelector("#quick-maps").innerHTML = TRIP.quickMaps.map((item) => `
    <a class="map-link" href="${item.url}" target="_blank" rel="noopener">📍 ${escapeHtml(item.label)}</a>
  `).join("");
}

function renderDays() {
  document.querySelector("#days-container").innerHTML = TRIP.days.map(createDay).join("");
}

function createDay(day) {
  return `
    <section class="day-section" id="${day.id}">
      <div class="day-shell">
        <div class="day-cover">
          <img src="${day.coverImage}" alt="${escapeHtml(day.title)}" loading="lazy">
          <div class="day-cover__content">
            <span class="day-number">${escapeHtml(day.label)}</span>
            <p>${escapeHtml(day.date)}</p>
            <h2>${escapeHtml(day.title)}</h2>
            <span>${escapeHtml(day.description)}</span>
          </div>
        </div>
        <div class="timeline">
          ${day.stops.map((stop, index) => createStop(stop, index)).join("")}
        </div>
      </div>
    </section>
  `;
}

function createStop(stop, index) {
  const image = stop.image ? `
    <div class="stop-card__image">
      <img src="${stop.image}" alt="${escapeHtml(stop.title)}" loading="lazy" referrerpolicy="no-referrer">
    </div>
  ` : "";
  const badge = stop.badge ? `<span class="badge">${escapeHtml(stop.badge)}</span>` : "";
  const map = stop.map ? `<a class="button button--small" href="${stop.map}" target="_blank" rel="noopener">📍 Map</a>` : "";
  const videoUrls = [].concat(stop.video || []);
  const video = videoUrls.map((url, i) => `<a class="button button--small button--video" href="${url}" target="_blank" rel="noopener">▶ Video${videoUrls.length > 1 ? ` ${i + 1}` : ""}</a>`).join("");
  const note = stop.note ? `<p class="stop-note">ℹ️ ${escapeHtml(stop.note)}</p>` : "";
  const travelClass = stop.type === "travel" ? " stop-card--travel" : "";

  return `
    <article class="timeline-item">
      <div class="timeline-marker">${index + 1}</div>
      <div class="stop-card${travelClass}">
        ${image}
        <div class="stop-card__body">
          <div class="stop-card__top">
            <time>${escapeHtml(stop.time)}</time>
            ${badge}
          </div>
          <h3>${escapeHtml(stop.title)}</h3>
          <div class="stop-card__meta">
            ${stop.duration ? `<span>⏱ ${escapeHtml(stop.duration)}</span>` : ""}
            <span class="type-label">${getTypeLabel(stop.type)}</span>
          </div>
          ${stop.subtitle ? `<p>${escapeHtml(stop.subtitle)}</p>` : ""}
          ${note}
          ${map || video ? `<div class="stop-card__actions">${map}${video}</div>` : ""}
        </div>
      </div>
    </article>
  `;
}

function renderInstagram() {
  document.querySelector("#insta-grid").innerHTML = TRIP.instagram.map((item) => `
    <a class="insta-card" href="${item.url}" target="_blank" rel="noopener" aria-label="Open ${escapeHtml(item.label)} on Instagram">
      <img src="${INSTAGRAM_ICON}" alt="" width="36" height="36" loading="lazy">
      <span>${escapeHtml(item.label)}</span>
    </a>
  `).join("");
}

function renderFooter() {
  setText("footer-title", TRIP.title);
  setText("footer-subtitle", `${TRIP.dates} · Base: ${TRIP.base}`);
}

function setupPrintButton() {
  document.querySelector("#print-button").addEventListener("click", () => window.print());
}

function getTypeLabel(type) {
  const labels = { travel:"Travel", food:"Food", place:"Place", christmas:"Christmas", highlight:"Highlight", rest:"Rest", start:"Start" };
  return labels[type] || "Stop";
}

// If any image URL fails to load, swap in a random placeholder so no card is left blank.
document.addEventListener("error", (event) => {
  const img = event.target;
  if (img.tagName !== "IMG" || img.dataset.fallback) return;
  img.dataset.fallback = "1";
  img.src = randomPhoto(img.alt || "fallback");
}, true);

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

function escapeHtml(value) {
  return String(value).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");
}
