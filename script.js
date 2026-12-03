"use strict";

const $ = id => document.getElementById(id);
const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const projectById = new Map(LAB.projects.map(p => [p.id, p]));
const machineById = new Map(LAB.machines.map(m => [m.id, m]));
const phone = matchMedia("(max-width: 740px)");
const statuses = ["Done", "In progress", "Planned"];
const profile = LAB.profile;
let plan = false;
let machine = "gateway";
let route = "";
let skill = "";
const homeTitle = document.title;
let drawShelfModels;
let returnLink = null;
let indexRequest = "";
let activeCard = null;
let packetFrame = 0;
const calmMotion = matchMedia("(prefers-reduced-motion: reduce)");

function icon(name, size = 24) {
  const shapes = {
    network:'<path d="M12 7v5M4 17v-5h16v5"/><rect x="9" y="2" width="6" height="5" rx="1"/><rect x="1" y="17" width="6" height="5" rx="1"/><rect x="17" y="17" width="6" height="5" rx="1"/>',
    file:'<path d="M5 2h10l4 4v16H5zM14 2v5h5M8 11h8M8 15h8M8 18h5"/>',
    flag:'<path d="M5 22V3m0 1c5-4 9 4 15 0v10c-6 4-10-4-15 0"/>',
    monitor:'<rect x="2" y="3" width="20" height="14" rx="1"/><path d="M5 6h14v8H5zM9 17v3m6-3v3m-9 1h12"/>',
    server:'<rect x="4" y="1.5" width="16" height="21" rx="1"/><path d="M4 8h16M4 15h16M7 5h5M7 12h5M7 18h5M16 5h1M16 12h1M16 18h1"/>',
    gateway:'<path d="m2 10 3-6h14l3 6M2 10h20v9H2zM5 13h4v3H5zM14 14h1m3 0h1"/>',
    github:'<path fill="currentColor" stroke="none" d="M12 .8a11.3 11.3 0 0 0-3.57 22c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.51-1.31-1.26-1.66-1.26-1.66-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1 1.7 2.55.68 3.2.52.1-.73.39-1.23.71-1.51-2.51-.29-5.15-1.26-5.15-5.59 0-1.24.45-2.25 1.17-3.04-.12-.29-.51-1.44.11-3 0 0 .95-.3 3.1 1.16a10.86 10.86 0 0 1 5.65 0c2.16-1.46 3.1-1.16 3.1-1.16.62 1.56.23 2.71.12 3 .73.79 1.16 1.8 1.16 3.04 0 4.34-2.65 5.3-5.17 5.58.41.35.77 1.04.77 2.1v3.5c0 .3.2.65.78.54A11.3 11.3 0 0 0 12 .8z"/>'
  };
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round">${shapes[name]}</svg>`;
}
function badge(status) {
  return `<span class="badge s${statuses.indexOf(status)}"><b aria-hidden="true"></b>${esc(status)}</span>`;
}
function machineStatus(m) {
  return m.phase ? LAB.phases.find(p => p[0] === m.phase)[2] : m.status;
}
function noteText(text) {
  return `<span class="quiet">${esc(text)}</span>`;
}
// Parse editable destinations before placing them in a link or image.
function httpsLink(value) {
  if (typeof value !== "string" || !value.trim()) return "";
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password ? url.href : "";
  } catch { return ""; }
}

function localAsset(value) {
  if (typeof value !== "string" || !value.trim()) return "";
  try {
    const base = new URL(".", location.href);
    const url = new URL(value, base);
    if (!["http:", "https:", "file:"].includes(base.protocol) ||
        url.protocol !== base.protocol || url.host !== base.host || url.username || url.password) return "";
    if (base.protocol === "file:" && !url.pathname.startsWith(base.pathname)) return "";
    return url.href;
  } catch { return ""; }
}

function emailLink(value) {
  if (typeof value !== "string") return "";
  const match = /^([^\s@?#,;<>]+)@([^\s@?#,;<>]+)$/u.exec(value.trim());
  return match ? "mailto:" + encodeURIComponent(match[1]) + "@" + encodeURIComponent(match[2]) : "";
}

function setupProfile() {
  const github = httpsLink(profile.github);
  const resume = localAsset(profile.resume) || httpsLink(profile.resume);
  const photo = localAsset(profile.photo);
  $("byline-name").textContent = profile.preferredName;
  $("pitch").textContent = profile.pitch;
  $("availability").textContent = profile.availability;
  if (github) $("header-github").href = github;
  else $("header-github").removeAttribute("href");
  $("header-github").innerHTML = icon("github", 18) + '<span class="github-label">GitHub</span>';
  $("facts").innerHTML = LAB.facts.map(([value,label,symbol]) => `<div class="fact">${icon(symbol)}<strong>${esc(value)}</strong><span>${esc(label)}</span></div>`).join("");
  $("resume").innerHTML = resume ? `<a href="${esc(resume)}" class="button resume">${icon("file",16)}View résumé (PDF)</a>` : `<span class="resume">${icon("file",16)}Résumé <small>Pending</small></span>`;
  $("about-title").textContent = profile.name;
  $("portrait").innerHTML = photo ? `<img src="${esc(photo)}" alt="${esc(profile.preferredName)}">` : `<span class="photo-slot">Profile photo placeholder</span>`;
  $("about-copy").innerHTML = profile.about.map(s => `<p>${esc(s)}</p>`).join("");
  $("contact-links").innerHTML = (github ? `<a href="${esc(github)}">${icon("github",18)}github.com/jsaraza</a>` : "") + [[profile.email || "Email",emailLink(profile.email)],["LinkedIn",httpsLink(profile.linkedIn)]].map(([label,url]) => url ? `<a href="${esc(url)}">${esc(label)}</a>` : `<span>${esc(label)} <small>Placeholder</small></span>`).join("");
  const usedInLab = new Set(LAB.projects.filter(p => p.status !== "Planned").flatMap(p => p.skills));
  $("skill-list").innerHTML = LAB.skillGroups.map(group => {
    const terms = group.skills.map(name => usedInLab.has(name)
      ? `<a href="#skill/${encodeURIComponent(name)}">${esc(name)}</a>`
      : `<span>${esc(name)}</span>`).join("");
    const source = localAsset(group.source) || httpsLink(group.source);
    const citation = source ? `<a class="skill-source" href="${esc(source)}">${esc(group.sourceLabel)}</a>` : "";
    return `<div class="skill-row"><h3>${esc(group.title)}</h3><div><p class="skill-example">${esc(group.example)}</p><div class="skill-terms">${terms}</div>${citation}</div></div>`;
  }).join("");
}
function setupProjectModels() {
  // Keep the illustrations off the initial load path and out of direct case links.
  function loadModels() {
    const script = document.createElement("script");
    script.src = "shelf-models.js";
    document.head.append(script);
  }
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        observer.disconnect();
        loadModels();
      }
    });
    observer.observe($("project-list"));
  } else loadModels();
}

function projects(announce = false) {
  const status = $("status-filter").value;
  const matches = LAB.projects.filter(p => (!skill || p.skills.includes(skill)) &&
    (status === "current" ? p.status !== "Planned" : p.status === status));
  const rows = matches.filter(p => p.status !== "Planned");
  const planned = matches.filter(p => p.status === "Planned");
  $("active-skill").innerHTML = skill ? `<div class="filter-tag">Skill · ${esc(skill)} <a href="#projects" aria-label="Clear skill filter">Clear</a></div>` : "";
  const list = $("project-list");
  list.hidden = !rows.length;
  const key = rows.map(p => p.id).join(",");
  if (list.dataset.selection !== key) {
    list.dataset.selection = key;
    list.style.setProperty("--slots", Math.max(1, Math.min(4, rows.length)));
    list.innerHTML = rows.map(p => `<a class="project-row" href="#project/${esc(p.id)}">
      <span class="model-bay" aria-hidden="true"><svg viewBox="0 0 148 100" data-model="${esc(p.id)}" focusable="false"></svg></span><span class="shelf-label"><strong>${esc(p.indexTitle || p.title)}</strong>
      <span class="shelf-state">${badge(p.status)}${p.status === "In progress" && p.indexNote ? `<small>· ${esc(p.indexNote)}</small>` : ""}</span>${p.indexSummary ? `<span class="index-summary">${esc(p.indexSummary)}</span>` : ""}</span></a>`).join("");
    drawShelfModels?.(list);
  }
  const next = $("next-up");
  next.hidden = !planned.length;
  if (planned.length && !rows.length) next.open = true;
  $("next-count").textContent = planned.length + " planned";
  $("next-list").innerHTML = planned.map(p => `<li><a class="next-link" href="#project/${esc(p.id)}">${esc(p.indexTitle || p.title)}</a></li>`).join("");
  $("no-projects").hidden = matches.length > 0;
  if (announce) $("announcement").textContent = rows.length + " hands-on and " + planned.length + " planned projects";
}
const roadStops = LAB.roadmap.map(item => {
  const project = projectById.get(item.project);
  const related = (item.projects || []).map(id => projectById.get(id)).filter(Boolean);
  const projects = project ? [project] : related;
  const status = item.status || (projects.every(p => p.status === projects[0]?.status)
    ? projects[0]?.status : "In progress") || "Planned";
  const title = item.title || project?.title || item.label;
  return { ...item, title, status, projects, label:item.label || project?.indexTitle || title,
    symbol:item.symbol || item.project, summary:item.summary || project?.summary };
}).filter(stop => stop.status !== "Planned");

function roadLink(p, text) {
  return `<a href="#project/${esc(encodeURIComponent(p.id))}">${esc(text)}</a>`;
}

function roadmap() {
  $("road-list").innerHTML = roadStops.map(stop => {
    const title = stop.project ? roadLink(stop.projects[0], stop.title) : esc(stop.title);
    const related = stop.project ? "" : stop.projects.map(p => roadLink(p, p.title)).join(" / ");
    return `<li><div>${title}${stop.detail ? `<small>${esc(stop.detail)}</small>` : ""}${related ? `<small>${related}</small>` : ""}</div>${badge(stop.status)}</li>`;
  }).join("");
  // The working list stays available while the optional diagram is on its way.
  function loadDiagram() {
    const skin = document.createElement("link");
    skin.id = "road-skin";
    skin.rel = "stylesheet";
    skin.href = "roadmap.css?v=1";
    skin.addEventListener("load", () => { skin.dataset.ready = "true"; }, {once:true});
    document.head.append(skin);
    const script = document.createElement("script");
    script.src = "roadmap.js?v=2";
    document.head.append(script);
  }
  if (!("IntersectionObserver" in window)) { loadDiagram(); return; }
  const observer = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) {
      observer.disconnect();
      loadDiagram();
    }
  }, { rootMargin:"600px" });
  observer.observe($("roadmap"));
}
const positions = {
  built:{dc:[24,26],client:[24,76],gateway:[72,51]},
  plan:{dc:[17,26],client:[17,76],gateway:[50,51],splunk:[83,26],edr:[83,76]}
};
function graph(planned, interactive = true) {
  const coords = planned ? positions.plan : positions.built;
  const target = interactive && planned && LAB.routes.find(r => r.id === route);
  const edges = new Map();
  function elbow([x,y], [endX,endY]) {
    const mid = (x + endX) / 2;
    return `M${x},${y} H${mid} V${endY} H${endX}`;
  }
  const paths = Object.keys(coords).filter(id => id !== "gateway").map(id => {
    const outbound = id === "splunk" || id === "edr";
    const d = outbound ? elbow(coords.gateway,coords[id]) : elbow(coords[id],coords.gateway);
    edges.set(id,d);
    const highlighted = target && (id === target.to || target.from.includes(id));
    return `<path class="wire ${outbound ? "future" : ""} ${highlighted ? "traced" : ""}" d="${d}"/>`;
  }).join("");
  const packets = target ? target.from.map(id => {
    const d = (id === "gateway" ? "" : edges.get(id)+" ") + edges.get(target.to);
    return `<g class="packet-strand"><path class="packet-rail" d="${d}"/><g class="map-packet">
      <path class="packet-rim" d="M0 0h.01"/><path class="packet-core" d="M0 0h.01"/></g></g>`;
  }).join("") : "";
  const nodes = Object.keys(coords).map(id => {
    const m=machineById.get(id), status=machineStatus(m);
    const content = `${icon(m.icon,28)}<span class="node-copy"><strong>${esc(m.name)}</strong><small>${esc(m.role)}</small></span><span class="node-state s${statuses.indexOf(status)}" aria-label="${esc(status)}"><b></b></span>`;
    const selected = interactive && id === machine;
    return `<div class="node-slot" ${interactive ? `id="slot-${id}"` : ""} data-machine="${id}">${interactive ? `<a class="node ${selected ? "chosen" : ""}" id="node-${id}" href="#node/${id}" title="${esc(m.role+" · "+status)}" ${selected ? 'aria-current="true"' : ""}>${content}</a>` : `<div class="node">${content}</div>`}</div>`;
  }).join("");
  return `<svg class="wires" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${paths}${packets}</svg>${nodes}`;
}
function positionNodes(graphElement, planned) {
  const coords = planned ? positions.plan : positions.built;
  for (const slot of graphElement.querySelectorAll(".node-slot")) {
    const [x, y] = coords[slot.dataset.machine];
    slot.style.setProperty("--x", x + "%");
    slot.style.setProperty("--y", y + "%");
  }
}

function inspector() {
  const m = machineById.get(machine);
  $("inspector").innerHTML = m ? `<div class="inspector-top"><span class="micro">Machine notes</span><button class="close-notes" data-action="close-notes" aria-label="Close machine notes">×</button></div><div class="inspect-name">${icon(m.icon,32)}<h3>${esc(m.name)}</h3></div>${badge(machineStatus(m))}<div class="address">${esc(m.address)}</div><p>${esc(m.note)}</p><a class="text-link" href="#project/${esc(m.project)}">Read project notes</a>` : `<div class="micro">Machine notes</div><p>Select a machine to inspect its role and project notes.</p>`;
}
function moveInspector() {
  const panel = $("inspector");
  const parent = phone.matches && machine ? $("slot-"+machine) : $("map-shell");
  if (parent && panel.parentElement !== parent) parent.append(panel);
  panel.hidden = phone.matches && !machine;
}
function traceReceipt(chosen) {
  if (!chosen) return "";
  const hops = [chosen.source];
  if (!chosen.from.includes("gateway")) hops.push(machineById.get("gateway").name);
  hops.push(chosen.target);
  return `<div class="trace-receipt"><p>Planned · <strong>${esc(chosen.port)}</strong></p>
    <ol aria-label="Planned route">${hops.map(name => `<li>${esc(name)}</li>`).join("")}</ol></div>`;
}
function playPackets() {
  if (calmMotion.matches || phone.matches) return;
  const strands = [...$("graph").querySelectorAll(".packet-strand")].map(group => {
    const rail = group.querySelector(".packet-rail");
    return {rail, marker:group.querySelector(".map-packet"), length:rail.getTotalLength()};
  });
  if (!strands.length) return;
  const start = performance.now();
  function frame(now) {
    packetFrame = 0;
    if ($("home").hidden || document.hidden || calmMotion.matches || phone.matches) {
      strands.forEach(s => s.marker.style.opacity = "0");
      return;
    }
    const elapsed = now - start;
    for (const [i,s] of strands.entries()) {
      const t = (elapsed-i*230)/1650;
      s.marker.style.opacity = t >= 0 && t < 1 ? "1" : "0";
      if (t < 0 || t >= 1) continue;
      const point = s.rail.getPointAtLength(t*s.length);
      s.marker.setAttribute("transform",`translate(${point.x} ${point.y})`);
    }
    if (elapsed < 1650+(strands.length-1)*230) packetFrame=requestAnimationFrame(frame);
  }
  packetFrame=requestAnimationFrame(frame);
}
function selectTrace(selected, navigate) {
  plan = true;
  route = selected.id;
  if (!navigate && location.hash !== "#route/"+route) history.pushState(null,"","#route/"+route);
  machine = selected.to;
  drawMap();
  if (navigate) align("lab-map",true);
  else Array.from($("trace-controls").querySelectorAll("[data-trace]")).find(button => button.dataset.trace === route)?.focus({preventScroll:true});
  $("announcement").textContent="Planned route. "+selected.source+" to "+selected.target+" on "+selected.port;
  playPackets();
}
function drawMap() {
  if (packetFrame) {cancelAnimationFrame(packetFrame); packetFrame=0;}
  // Move the inspector out before replacing nodes, preserving its ID and listeners.
  $("map-shell").append($("inspector"));
  $("built").setAttribute("aria-pressed", String(!plan));
  $("planned").setAttribute("aria-pressed", String(plan));
  $("map-label").textContent = plan ? "Mini-SOC / target architecture" : LAB.mapLabel;
  $("graph").innerHTML = graph(plan);
  positionNodes($("graph"), plan);
  const chosen = LAB.routes.find(r => r.id === route);
  $("trace-controls").innerHTML = plan ? `<div class="traces"><span class="micro">Trace a planned route</span><div class="trace-buttons">${LAB.routes.map(r => `<button data-trace="${esc(r.id)}" aria-pressed="${r.id===route}">${esc(r.label)}</button>`).join("")}</div>${traceReceipt(chosen)}</div>` : "";
  inspector();
  moveInspector();
}
function architecture() {
  return `<figure class="case-diagram"><figcaption>Mini-SOC target architecture <span>Planned routes</span></figcaption><div class="graph static-graph">${graph(true,false)}</div></figure>
    <dl class="architecture-details">${LAB.architecture.map(([name,desc])=>`<div><dt>${esc(name)}</dt><dd>${esc(desc)}</dd></div>`).join("")}</dl><a class="text-link" href="#plan">Open interactive diagram</a>`;
}
function socContent() {
  const i=LAB.incident, m=LAB.measurement;
  return `<h2>Lab network</h2><figure class="case-diagram"><figcaption>Built so far</figcaption><div class="graph built-graph">${graph(false,false)}</div></figure>
    <details class="future-notes"><summary>Planned architecture and remaining phases</summary>${architecture()}
    <h2>Phase tracker</h2><ol class="phases">${LAB.phases.map(([n,title,s,desc])=>`<li><span class="code">${"Phase "+esc(n)}</span><div><h3>${esc(title)}</h3><p>${esc(desc)}</p></div>${badge(s)}</li>`).join("")}</ol>
    <h2>Planned detections</h2><p>${esc(LAB.detectionPlan)}</p><div class="detection-list">${LAB.detections.map(([n,title,logic,attack])=>`<details><summary><span class="code">${esc(n)}</span>${esc(title)}</summary><p>${esc(logic)}</p><p class="mono">MITRE ATT&amp;CK · ${esc(attack)}</p></details>`).join("")}</div>
    <h2>${esc(i.title)}</h2><p>${esc(i.summary)}</p><ol>${i.steps.map(s=>`<li>${esc(s)}</li>`).join("")}</ol><dl class="incident-metrics">${i.metrics.map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
    <h2>Measuring on public data</h2><p>${esc(m.plan)}</p><table class="metrics"><caption>Planned detection evaluation</caption><thead><tr><th scope="col">Metric</th><th scope="col">Before tuning</th><th scope="col">After tuning</th></tr></thead><tbody>${m.metrics.map(([k,before,after])=>`<tr><th scope="row">${esc(k)}</th><td>${esc(before)}</td><td>${esc(after)}</td></tr>`).join("")}</tbody></table>
    <h2>PowerShell learning track</h2><p>${esc(LAB.scriptPlan)}</p><ol>${LAB.scripts.map(s=>`<li>${esc(s)}</li>`).join("")}</ol>
    <a class="text-link" href="#project/grc">Explore the planned GRC iteration</a></details>`;
}
function casePlate(project) {
  const diagram = project.diagram;
  if (!diagram) return "";
  const labels = diagram.labels.map(([x, y, label]) =>
    `<text x="${esc(x)}" y="${esc(y)}" text-anchor="middle">${esc(label)}</text>`
  ).join("");
  return `<figure class="case-plate" aria-labelledby="plate-title">
    <figcaption>
      <div class="plate-heading"><strong id="plate-title">${esc(diagram.title)}</strong><span>${esc(diagram.scope || project.status)}</span></div>
      <p>${esc(diagram.description)}</p>
    </figcaption>
    <svg class="plate-art" viewBox="0 0 480 240" role="img" aria-label="${esc(diagram.labels.map(parts => parts[2]).join(", "))}">
      <image href="assets/case-${esc(encodeURIComponent(project.id))}.svg" width="480" height="240"/>
      ${labels}
    </svg>
  </figure>`;
}
function labEvidence(project) {
  if (!project.evidence?.length) return "";
  const figures = project.evidence.map(item => {
    const image = localAsset(item.image);
    if (!image) return "";
    const source = httpsLink(item.source);
    return `<figure><a class="evidence-image" href="${esc(image)}" aria-label="Open screenshot of ${esc(item.title)}">
      <img src="${esc(image)}" width="${esc(item.width)}" height="${esc(item.height)}" loading="lazy" decoding="async" alt="${esc(item.caption)}"></a>
      <figcaption><strong>${esc(item.title)}</strong><p>${esc(item.caption)}</p>
      ${source ? `<a href="${esc(source)}">${esc(item.sourceLabel)}</a>` : ""}</figcaption></figure>`;
  }).join("");
  return `<section class="lab-evidence" aria-labelledby="evidence-heading"><h2 id="evidence-heading">Lab evidence</h2><div>${figures}</div></section>`;
}
function showCase(p) {
  const repo = httpsLink(p.repo);
  const origin = returnLink?.hash.startsWith("#node/") && machineById.get(returnLink.hash.slice(6));
  const plate = origin ? `<span class="origin-plate">${esc(origin.name)}</span>` : "";
  $("home").hidden = true;
  const article = $("case");
  article.hidden = false;
  const sections = p.sections.map(([title,items]) => `<section><h2>${esc(title)}</h2>${items.map(t=>`<p>${esc(t)}</p>`).join("")}</section>`).join("");
  const planned = p.status === "Planned";
  const skillTags = p.skills.map(name => planned ? `<span>${esc(name)}</span>` : `<a href="#skill/${encodeURIComponent(name)}">${esc(name)}</a>`).join("");
  article.innerHTML = `<a class="back-link" href="#projects">Project index</a><header class="case-header${p.diagram ? " case-spread" : ""}"><div class="case-copy"><div class="case-meta">${plate}<span class="code">${esc(p.code)}</span>${badge(p.status)}${p.note ? noteText(p.note) : ""}</div><h1 tabindex="-1" id="case-title">${esc(p.title)}</h1><p class="case-intro">${esc(p.summary)}</p>${repo ? `<a class="button primary" href="${esc(repo)}">${icon("github",16)}GitHub repository</a>` : ""}</div>${casePlate(p)}</header><div class="case-body">${labEvidence(p)}${sections}<h2>${planned ? "Planned tools and skills" : "Skills used"}</h2><div class="chips">${skillTags}</div>${p.id==="soc"?socContent():""}<div class="case-end"><a href="${returnLink ? esc(returnLink.hash) : "#projects"}">Return to ${returnLink?.label || "project index"}</a></div></div>`;
  if (p.id === "soc") {
    positionNodes(article.querySelector(".built-graph"), false);
    positionNodes(article.querySelector(".static-graph"), true);
  }
  document.title = profile.preferredName+" — "+p.title;
  window.scrollTo(0,0);
  $("case-title").focus({preventScroll:true});
}

// Each column is one byte of the title, with its most significant bit at the top.
function printCaseCard(project) {
  const reader = $("case-card-template").content.firstElementChild.cloneNode(true);
  reader.querySelector(".card-code").textContent = project.code;
  reader.querySelector(".card-title").textContent = project.title;
  reader.querySelector(".card-status").textContent = project.status;
  const strip = reader.querySelector(".card-punches");
  const bytes = new TextEncoder().encode(project.title);
  const holes = [];
  const guides = [];
  bytes.forEach((byte, column) => {
    for (let bit = 0; bit < 8; bit++) {
      const x = column * 10;
      const y = bit * 7;
      if (byte & (128 >> bit)) holes.push(`M${x} ${y}h6v4h-6z`);
      else guides.push(`M${x + 2} ${y + 2}h2`);
    }
  });
  strip.setAttribute("viewBox", `0 0 ${Math.max(10, bytes.length * 10)} 56`);
  strip.querySelector(".card-bits").setAttribute("d", holes.join(""));
  strip.querySelector(".card-bit-guides").setAttribute("d", guides.join(""));
  return reader;
}

async function openFromIndex(project) {
  const reader = printCaseCard(project);
  const card = reader.firstElementChild;
  let animation;
  const registered = "translate3d(0, 0, 0)";
  function end(openNow) {
    if (activeCard !== end) return;
    activeCard = null;
    animation?.cancel();
    reader.remove();
    if (openNow && location.hash === "#project/" + project.id && $("case").hidden) showCase(project);
  }
  activeCard = end;
  document.body.append(reader);
  try {
    animation = card.animate([{transform:"translate3d(0, 101%, 0)"}, {transform:registered}], {
      duration:210, easing:"cubic-bezier(.18,.72,.18,1)", fill:"both"
    });
    await animation.finished;
    if (activeCard !== end || location.hash !== "#project/" + project.id) return;
    showCase(project);
    animation.cancel();
    // Hold the sheet for one registration beat, then eject it sideways.
    animation = card.animate([{transform:registered}, {transform:"translate3d(-101%, 0, 0)"}], {
      delay:85, duration:250, easing:"cubic-bezier(.6,.04,.72,.38)", fill:"both"
    });
    await animation.finished;
  } catch {
    end(true);
  } finally {
    end(false);
  }
}
calmMotion.addEventListener("change", () => { if (calmMotion.matches) activeCard?.(true); });
document.addEventListener("visibilitychange", () => { if (document.hidden) activeCard?.(true); });
window.addEventListener("pagehide", () => activeCard?.(true));

function closeMenu() {
  $("menu").setAttribute("aria-expanded","false");
  $("main-nav").classList.remove("opened");
}
function align(id, focus = false) {
  const el=$(id);
  if(!el) return;
  el.scrollIntoView({block:"start"});
  if(focus) { el.tabIndex=-1; el.focus({preventScroll:true}); }
}
function routePage(initial = false) {
  const [page,key] = location.hash.slice(1).split("/");
  const wasCase = !$("case").hidden;
  const wasOpening = Boolean(activeCard);
  activeCard?.(false);
  const fromIndex = indexRequest === location.hash;
  indexRequest = "";
  closeMenu();
  if(page === "project" && projectById.has(key)) {
    const project = projectById.get(key);
    const animate = !initial && !wasCase && !document.hidden && !calmMotion.matches;
    if (animate && fromIndex && Element.prototype.animate && window.TextEncoder) {
      openFromIndex(project);
    } else if (animate && returnLink?.hash.startsWith("#node/") && document.startViewTransition) {
      const origin = document.querySelector(".inspect-name h3");
      if (!origin) { showCase(project); return; }
      origin.style.viewTransitionName="machine-label";
      document.startViewTransition(() => {
        origin.style.viewTransitionName="";
        if (location.hash !== "#project/"+key) return;
        showCase(project);
      });
    } else showCase(project);
    return;
  }
  $("case").hidden = true;
  $("home").hidden = false;
  document.title=homeTitle;
  if(page === "node" && machineById.has(key)) {
    if(!(key in positions.built)) plan=true;
    machine=key;
    route="";
    drawMap();
    const node=$("node-"+key);
    if(initial || wasCase) align("lab-map");
    node.focus({preventScroll:true});
    if(phone.matches && !initial) node.scrollIntoView({block:"nearest"});
    $("announcement").textContent="Machine notes opened for "+machineById.get(key).name;
  } else if(page==="route" && LAB.routes.some(r => r.id===key)) {
    selectTrace(LAB.routes.find(r => r.id===key),true);
  } else if(page==="plan" || page==="built") {
    plan=page==="plan";
    route="";
    if(!plan && !(machine in positions.built)) machine="gateway";
    drawMap();
    if(initial || wasCase) align("lab-map");
  } else if(page==="skill") {
    try { skill=decodeURIComponent(key || ""); } catch { skill=""; }
    if (!((wasCase || wasOpening) && returnLink?.hash === location.hash)) $("status-filter").value="current";
    projects();
    align("projects",true);
  } else {
    skill="";
    projects();
    if(page && $(page)) align(page,wasCase);
    else if(wasCase) align("top");
  }
  if((wasCase || wasOpening) && returnLink && location.hash===returnLink.hash) {
    const el = returnLink.projectHash
      ? Array.from($("projects").querySelectorAll(".project-row, .next-link")).find(link => link.hash === returnLink.projectHash)
      : returnLink.nodeId ? $(returnLink.nodeId) : document.querySelector(returnLink.selector);
    if(el) {el.focus({preventScroll:true});el.scrollIntoView({block:"nearest"});}
  }
}
$("menu").addEventListener("click", () => {
  const open=$("main-nav").classList.toggle("opened");
  $("menu").setAttribute("aria-expanded",String(open));
});
document.addEventListener("keydown", e => {
  if(e.key==="Escape") activeCard?.(true);
  if(e.key==="Escape" && $("main-nav").classList.contains("opened")) {closeMenu();$("menu").focus();}
});
$("status-filter").addEventListener("change", () => projects(true));
function setView(view) {
  if(location.hash==="#"+view) routePage();
  else location.hash=view;
}
$("built").addEventListener("click",()=>setView("built"));
$("planned").addEventListener("click",()=>setView("plan"));
document.addEventListener("click", e => {
  const btn=e.target.closest("button");
  if(btn?.dataset.trace) {
    const selected=LAB.routes.find(r=>r.id===btn.dataset.trace);
    if(selected) selectTrace(selected,false);
  } else if(btn?.dataset.action==="close-notes") {
    const prev=machine;
    machine="";route="";
    history.replaceState(null,"",plan?"#plan":"#built");
    drawMap();$("node-"+prev)?.focus({preventScroll:true});
  } else if(btn?.dataset.action==="reset") {
    skill="";$("status-filter").value="current";setView("projects");
  }
  const a=e.target.closest('a[href^="#"]');
  if(!a || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  if(a.hash.startsWith("#project/") && $("case").hidden) {
    indexRequest = a.classList.contains("project-row") ? a.hash : "";
    if (a.closest(".inspector")) returnLink={hash:"#node/"+machine,nodeId:"node-"+machine,label:"lab map"};
    else if (a.closest(".journey")) returnLink={hash:"#signal-path",selector:".journey-notes .text-link",label:"the access check"};
    else if (a.closest(".slip-printer")) returnLink={hash:"#roadmap",selector:".change-slip",label:"roadmap"};
    else if (a.closest("#roadmap")) {
      const selector = a.closest("#road-note") ? "#road-note" : "#road-list";
      returnLink={hash:"#roadmap",selector:selector+' a[href="'+CSS.escape(a.hash)+'"]',label:"roadmap"};
    }
    else if (a.id==="crt-link") returnLink={hash:"#top",selector:"#crt-link",label:"the workbench"};
    else if (a.closest("#projects") && skill) returnLink={hash:"#skill/"+encodeURIComponent(skill),projectHash:a.hash,label:"filtered project index"};
    else returnLink={hash:"#projects",projectHash:a.hash,label:"project index"};
  }
  if(a.hash===location.hash) {e.preventDefault();routePage();}
});
phone.addEventListener("change",moveInspector);
window.addEventListener("hashchange",()=>routePage());
setupProfile();
roadmap();
setupProjectModels();
projects();
$("legend").innerHTML=statuses.map(badge).join("");
drawMap();
setupAccessJourney();
routePage(true);
