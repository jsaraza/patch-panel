"use strict";

function setupRoadDiagram() {
  if (!roadStops.length) return;
  const field = $("route-field");
  const traces = $("route-copper");
  const wire = traces.querySelector(".route-wire");
  const pulse = traces.querySelector(".route-pulse");
  const narrow = matchMedia("(max-width: 700px)");
  const diagrams = {
    ad: "M3 4h15v10H3z M7 17h8m-4-3v3m10-9h8v15h-8z M23 12h4m-4 4h4 M4 22h12l3-3",
    tickets: "M4 7h19v15H4z M8 3h19v15 M8 11h10m-10 4h6m-6 4h9",
    flag: "M7 24V3c6-5 11 5 18 0v12c-7 5-12-5-18 0 M4 24h9 M10 7c3-1 5 0 8 1",
    soc: "M2 3h28v16H2z M5 12h4l3-6 4 10 3-6h7 M12 19v4m8-4v4m-11 1h14",
    grc: "M5 3h22v21H5z M10 8h12m-12 5 2 2 3-4m2 2h5m-12 6h5m2 0h5",
    study: "M2 5q7-2 14 2 7-4 14-2v17q-7-2-14 2-7-4-14-2z M16 7v17 M5 10l7 1m-7 4 7 1m8-5 7-1",
    hardware: "M7 3h18v21H7z M11 8h10v10H11z M2 6h5m-5 5h5m-5 5h5m-5 5h5m18-15h5m-5 5h5m-5 5h5m-5 5h5",
    lambda: "M3 4h26v18H3z M3 9h26 M7 6.5h1m2 0h1 M11 19l5-7m-3-1h3l5 8",
    cloudtrail: "M4 14a4 4 0 0 1 2-7 7 7 0 0 1 13-1 5 5 0 0 1 6 9H6 M7 19h17m-17 4h10 M26 18v5",
    server: "M7 2h18v23H7z M7 10h18m-18 7h18 M10 6h7m3 0h2m-12 7h7m3 0h2m-12 8h7m3 0h2"
  };
  function glyph(stop) {
    const d = Object.hasOwn(diagrams, stop.symbol) ? diagrams[stop.symbol] : "M4 14h7l4-7 4 13 3-6h6";
    return `<svg viewBox="0 0 32 28" aria-hidden="true" focusable="false"><path d="${d}"></path></svg>`;
  }
  let selected = Math.max(0, roadStops.findIndex(s => s.project === "soc"));
  let animation;
  let segments = [];
  const format = n => String(n).padStart(2, "0");
  const buttons = roadStops.map((stop, i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "route-stop";
    button.setAttribute("aria-controls", "road-note");
    button.setAttribute("aria-label", `${i + 1}. ${stop.title}, ${stop.status}`);
    button.innerHTML = `<span class="socket">${glyph(stop)}<span class="socket-id">${format(i + 1)}</span></span>
      <strong>${esc(stop.label)}</strong>${badge(stop.status)}`;
    button.addEventListener("click", () => select(i, true));
    field.append(button);
    return button;
  });

  // All wires use the same coordinates as the HTML buttons. Edge turns pass outside the labels.
  function layTracks() {
    const cols = Math.min(buttons.length, narrow.matches ? 2 : 5);
    const rows = Math.ceil(buttons.length / cols);
    const width = 100 * cols;
    field.style.setProperty("--route-cols", cols);
    traces.setAttribute("viewBox", `0 0 ${width} ${rows * 100}`);
    let last;
    segments = buttons.map((button, i) => {
      const row = Math.floor(i / cols);
      const col = row % 2 ? cols - 1 - i % cols : i % cols;
      const x = col * 100 + 50, y = row * 100 + 30;
      button.style.gridColumn = String(col + 1);
      button.style.gridRow = String(row + 1);
      let path;
      if (!last) path = `M8 ${y} H${x}`;
      else if (last.y === y) path = `M${last.x} ${y} H${x}`;
      else {
        const edge = col === 0 ? 6 : width - 6;
        const shoulder = col === 0 ? edge + 7 : edge - 7;
        path = `M${last.x} ${last.y} H${shoulder} L${edge} ${last.y + 9} V${y - 9} L${shoulder} ${y} H${x}`;
      }
      last = { x, y };
      return path;
    });
    wire.setAttribute("d", segments.join(" "));
    animation?.cancel();
    pulse.setAttribute("d", segments[selected]);
  }

  function select(index, announce = false) {
    const stop = roadStops[index];
    selected = index;
    buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
    const links = stop.projects.map(p => roadLink(p, stop.project ? "Read project notes" : p.indexTitle || p.title)).join(" ");
    const note = $("road-note");
    note.innerHTML = `<div class="route-folio"><span>Milestone ${format(index + 1)} / ${format(roadStops.length)}</span>${glyph(stop)}</div>
      <h3>${esc(stop.title)}</h3>${badge(stop.status)}
      ${stop.detail ? `<p class="route-detail">${esc(stop.detail)}</p>` : ""}
      ${stop.summary ? `<p>${esc(stop.summary)}</p>` : ""}
      ${links ? `<div class="route-links">${links}</div>` : ""}`;
    pulse.setAttribute("d", segments[index]);
    animation?.cancel();
    if (announce) {
      $("announcement").textContent = [stop.title, stop.status, stop.detail, stop.summary].filter(Boolean).join(". ");
      if (!calmMotion.matches && pulse.animate) {
        animation = pulse.animate([{strokeDasharray:"1 1", strokeDashoffset:"1"}, {strokeDasharray:"1 1", strokeDashoffset:"0"}], {duration:340, easing:"ease-out"});
      }
    }
  }

  function setView(list, persist = false) {
    $("road-log").hidden = !list;
    $("road-diagram").hidden = list;
    $("road-show-list").setAttribute("aria-pressed", String(list));
    $("road-show-map").setAttribute("aria-pressed", String(!list));
    if (persist) {
      try { localStorage.setItem("patch-road-view", list ? "list" : "diagram"); } catch {}
    }
  }
  let preferList = $("road-log").contains(document.activeElement);
  try { preferList ||= localStorage.getItem("patch-road-view") === "list"; } catch {}
  layTracks();
  select(selected);
  setView(preferList);
  $("road-switch").hidden = false;
  $("road-show-map").addEventListener("click", () => setView(false, true));
  $("road-show-list").addEventListener("click", () => setView(true, true));
  narrow.addEventListener("change", layTracks);
  calmMotion.addEventListener("change", () => animation?.cancel());
}

const roadSkin = $("road-skin");
if (roadSkin.dataset.ready === "true") setupRoadDiagram();
else roadSkin.addEventListener("load", setupRoadDiagram, {once:true});
