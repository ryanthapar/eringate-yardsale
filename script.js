// ---- Site configuration -------------------------------------------------
// Paste the Google Form link here (the "Send" > link, or the embed URL).
// Leave empty to show a call/email fallback instead.
const FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSeepoBbmfRC4wqyl8r5tlj_T_GfG6lF5p884PLfV9FEgSGsgA/viewform";

const EVENT_DATE = new Date(2027, 4, 29, 8, 0);          // Sat May 29, 2027, 8:00 AM
const REG_DEADLINE = new Date(2027, 2, 25, 23, 59, 59);  // Mar 25, 2027
const ROUTE_MAP_RELEASE = new Date(2027, 4, 22);         // 1 week before the event
// Once the route map is ready, put the image/PDF in the repo and set this:
const ROUTE_MAP_FILE = "";                               // e.g. "route-map.png"
// --------------------------------------------------------------------------

const $ = (id) => document.getElementById(id);

// Countdown
(function () {
  const el = $("countdown"), days = Math.ceil((EVENT_DATE - new Date()) / 864e5);
  if (days > 1) el.textContent = days + " days to go!";
  else if (days === 1) el.textContent = "Tomorrow!";
  else if (days === 0) el.textContent = "It’s today!";
})();

// Registration form (Google Form embed)
(function () {
  const wrap = $("form-wrap");
  if (new Date() > REG_DEADLINE) {
    wrap.insertAdjacentHTML("afterbegin",
      '<p class="closed">Online registration has closed. Call (647) 699-7423 to ask about late registration.</p>');
    return;
  }
  if (!FORM_URL) {
    wrap.insertAdjacentHTML("afterbegin",
      '<div class="form-fallback"><p><strong>The online form is coming soon.</strong></p>' +
      '<p>To register now, call <a href="tel:+16476997423">(647) 699-7423</a> or email ' +
      '<a href="mailto:michelle@thaparteam.ca">michelle@thaparteam.ca</a>.</p></div>');
    return;
  }
  const src = FORM_URL + (FORM_URL.includes("?") ? "&" : "?") + "embedded=true";
  const f = document.createElement("iframe");
  f.src = src; f.title = "Yard sale registration form"; f.loading = "lazy";
  wrap.appendChild(f);
  wrap.insertAdjacentHTML("beforeend",
    '<p class="fine">Form not loading? <a href="' + FORM_URL + '" target="_blank" rel="noopener">Open it in a new tab</a>.</p>');
})();

// Route map (shown from one week before the event)
(function () {
  if (ROUTE_MAP_FILE && new Date() >= ROUTE_MAP_RELEASE) {
    $("route-map").innerHTML = '<a href="' + ROUTE_MAP_FILE + '" target="_blank" rel="noopener">' +
      '<img src="' + ROUTE_MAP_FILE + '" alt="Yard sale route map"></a>';
  }
})();

// Updates, loaded from updates.json (newest first)
(function () {
  const list = $("updates-list");
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  fetch("updates.json", { cache: "no-cache" })
    .then((r) => r.json())
    .then((items) => {
      if (!items.length) { list.innerHTML = '<p class="muted">No updates yet. Check back soon!</p>'; return; }
      items.sort((a, b) => b.date.localeCompare(a.date));
      list.innerHTML = items.map((u) => {
        const d = new Date(u.date + "T12:00:00").toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric" });
        return '<article class="update"><time datetime="' + esc(u.date) + '">' + d + "</time><h3>" +
          esc(u.title) + "</h3><p>" + esc(u.body) + "</p></article>";
      }).join("");
    })
    .catch(() => { list.innerHTML = '<p class="muted">Updates will appear here.</p>'; });
})();
