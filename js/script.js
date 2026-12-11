const $ = (s) => document.querySelector(s);

// Create an element. textContent keeps JSON text from being read as HTML.
function el(tag, text = "", className = "") {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}
function link(text, url, className = "") {
  const a = el("a", text, className);
  a.href = url;
  if (url.startsWith("http")) { a.target = "_blank"; a.rel = "noopener"; }
  return a;
}
function image(src, alt, className) {
  const img = el("img", "", className);
  img.src = src;
  img.alt = alt;
  return img;
}
function tags(items) {
  const list = el("ul", "", "tags");
  list.append(...items.map((item) => el("li", item)));
  return list;
}

/* ---------- Rendering ---------- */
// Return only the objects in a list, so bad or missing data does not crash the page
const list = (value) => (Array.isArray(value) ? value.filter((x) => x && typeof x === "object") : []);
const words = (value) => (Array.isArray(value) ? value : []);

function render(data) {
  const me = data.personalInfo;
  if (!me) throw new Error("personalInfo is missing");
  const socialLinks = list(data.socialLinks), skills = list(data.skills);
  const projects = list(data.projects), education = list(data.education);
  const footer = data.footer || {};
  document.title = `${me.name} | Portfolio`;
  $("#logo").textContent = me.monogram;

  const buttons = el("div", "", "row");
  list(data.cta).forEach((c, i) => buttons.append(link(c.label || "", c.url || "#home", i ? "btn ghost" : "btn")));
  // Links with an empty url are skipped so there are no broken links
  const socials = () => socialLinks.filter((s) => s.url).map((s) => {
    const a = link(s.platform || s.label || "Profile", s.url);
    a.insertAdjacentHTML("afterbegin", '<svg aria-hidden="true"><use></use></svg>');
    a.querySelector("use").setAttribute("href", `#${s.icon || "work"}`);
    return a;
  });
  const heroSocial = el("div", "", "row");
  heroSocial.append(...socials());
  $("#hero").append(el("p", me.greeting, "hello"), el("h1", me.name), el("p", me.title, "role"),
    el("p", me.tagline, "muted"), buttons, heroSocial);

  $("#portrait").append(image(me.image, `Profile photo of ${me.name}`, "frame"), el("figcaption", me.motto, "float"));
  $("#about-photo").append(image(me.image, me.fullName, "frame"));
  $("#bio").append(...words(me.about).map((text) => el("p", text)));
  [["University", me.university], ["Age", me.age], ["Program", me.program], ["Year level", me.yearLevel], ["Location", me.location]].forEach(([term, value]) => {
    const group = el("div");
    group.append(el("dt", term), el("dd", value));
    $("#facts").append(group);
  });

  $("#skills-note").textContent = me.skillsNote || "";
  skills.forEach((skill) => {
    const card = el("article", "", "card");
    card.innerHTML = '<svg aria-hidden="true"><use></use></svg>';
    card.querySelector("use").setAttribute("href", `#${skill.icon || "code"}`);
    card.append(el("h3", skill.category), tags(words(skill.items)));
    $("#skill-grid").append(card);
  });

  projects.forEach((project, i) => {
    const card = el("article", "", "card project");
    const body = el("div", "", "body");
    body.append(el("p", `Project ${String(i + 1).padStart(2, "0")}`, "num"), el("h3", project.title),
      el("p", project.description, "muted"), tags(words(project.technologies)));
    const row = el("div", "", "row");
    row.append(project.link ? link("View Project", project.link, "btn") : el("span", "Project link not yet available", "muted"));
    if (project.repository) row.append(link("GitHub repository", project.repository, "btn ghost"));
    body.append(row);
    card.append(image(project.image, project.imageAlt || `Screenshot of ${project.title}`, "shot"), body);
    $("#project-grid").append(card);
  });

  education.forEach((school) => {
    const item = el("li");
    const entry = el("article");
    entry.append(el("p", school.years, "num"), el("h3", school.institution),
      el("p", school.program), el("p", school.description, "muted"));
    item.append(entry);
    $("#schools").append(item);
  });

  $("#message").textContent = me.contactMessage;
  [link(me.email, `mailto:${me.email}`), el("span", me.location), ...socials()].forEach((node) => {
    const item = el("li");
    item.append(node);
    $("#contacts").append(item);
  });
  const topButton = el("button", "Back to top", "btn");
  topButton.addEventListener("click", () => window.scrollTo({ top: 0 }));
  $("#footer").append(el("p", me.monogram, "logo"), el("p", me.name), el("p", me.title), ...socials(),
    el("p", footer.copyright || ""), el("p", footer.tagline || ""), topButton);

  $("#form").addEventListener("submit", (event) => {
    event.preventDefault();
    // Validation: required, valid email, and not only spaces
    event.target.querySelectorAll("input, textarea").forEach((field) => {
      field.setCustomValidity(field.value.trim() ? "" : "Please fill in this field.");
      field.oninput = () => field.setCustomValidity("");
    });
    if (!event.target.reportValidity()) return;
    const f = new FormData(event.target);
    const body = `${f.get("message")}\n\nFrom: ${f.get("name")} (${f.get("email")})`;
    location.href = `mailto:${me.email}?subject=${encodeURIComponent(f.get("subject"))}&body=${encodeURIComponent(body)}`;
  });
}

/* ---------- Feature 2: dark mode ---------- */
function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  $("#theme").textContent = dark ? "Light mode" : "Dark mode";
  $("#theme").setAttribute("aria-pressed", dark);
}
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (error) { /* storage blocked */ }
setTheme(saved === "dark");
$("#theme").addEventListener("click", () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  setTheme(dark);
  try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (error) { /* storage blocked */ }
});

/* ---------- Feature 3: mobile menu ---------- */
document.documentElement.classList.add("js");
function setMenu(open) {
  $("#links").classList.toggle("open", open);
  $("#menu").setAttribute("aria-expanded", open);
}
$("#menu").addEventListener("click", () => setMenu(!$("#links").classList.contains("open")));
$("#links").addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

document.addEventListener("keydown", (event) => { if (event.key === "Escape") setMenu(false); });

/* ---------- Features 4 and 5: back to top, active navigation ---------- */
$("#top").addEventListener("click", () => window.scrollTo({ top: 0 }));
function onScroll() {
  $("#top").hidden = window.scrollY < 400;
  const sections = [...document.querySelectorAll("main section")];
  let current = sections.filter((s) => s.getBoundingClientRect().top <= innerHeight * 0.35).pop() || sections[0];
  if (innerHeight + scrollY >= document.body.scrollHeight - 4) current = sections[sections.length - 1];
  document.querySelectorAll("#links a").forEach((a) => {
    if (a.hash === `#${current.id}`) a.setAttribute("aria-current", "true");
    else a.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", onScroll, { passive: true });

/* ---------- Load the JSON ---------- */
async function loadPortfolio() {
  try {
    const response = await fetch("data/portfolio.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    render(data);
    $("#status").hidden = true;
    $("main").hidden = false;
    onScroll();
    fadeIn();
  } catch (error) {
    $("#status-text").setAttribute("role", "alert");
    $("#retry").hidden = false;
    $("#status-text").textContent = `Sorry, the portfolio could not load (${error.message}). Please refresh the page.`;
  }
}
function fadeIn() {
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add("show"); observer.unobserve(entry.target); }
  }), { threshold: 0.05 });
  document.querySelectorAll("main section > .wrap").forEach((node) => { node.classList.add("fade"); observer.observe(node); });
}
$("#retry").addEventListener("click", () => location.reload());
loadPortfolio();