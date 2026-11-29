// The monitor glass is registered to the original 640 × 427 workbench drawing.
(() => {
  const screen = document.getElementById("crt-display");
  const picture = document.getElementById("crt-picture");
  const controls = document.getElementById("bench-controls");
  const tune = document.getElementById("crt-tune");
  const link = document.getElementById("crt-link");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const stations = LAB.workbench.channels;
  const windows = LAB.routes.find(item => item.id === "windows");
  let station = 0;
  let sweep;

  function schematic() {
    const client = machineById.get("client");
    const server = machineById.get("dc");
    return `<text x="5" y="14" class="crt-heading">${esc(LAB.mapLabel.split(" / ")[0])}</text>
      <g class="phosphor-lines">
        <path class="crt-write" pathLength="1" d="M29 53v16h47v15 M124 55v14H76"/>
        <path d="M15 29h27v21H15z M19 34h18m-18 5h18m-18 5h9"/>
        <path d="M109 30h30v19h-30z M124 49v5m-10 1h21"/>
        <path d="m59 90 3-6h29l3 6v10H59z M60 90h32m-27 5h7m13 0h4"/>
      </g>
      <text x="29" y="64" text-anchor="middle" class="crt-tag">${esc(server.name)}</text>
      <text x="124" y="64" text-anchor="middle" class="crt-tag">${esc(client.name)}</text>
      <text x="76" y="115" text-anchor="middle" class="crt-caption">${esc(machineById.get("gateway").name)}</text>`;
  }
  function dnsRepair() {
    const correct = machineById.get("dc").address;
    return `<text x="6" y="15" class="crt-heading">DNS repair</text>
      <text x="7" y="39" class="crt-tag">ENTERED</text>
      <text x="6" y="56" class="crt-address crt-old">${esc(LAB.workbench.mistypedDns)}</text>
      <path class="crt-write crt-strike" pathLength="1" d="M5 51h127"/>
      <path class="crt-bracket" d="M9 67v10h13m-4-4 4 4-4 4"/>
      <text x="32" y="81" class="crt-tag">CORRECTED</text>
      <g class="crt-repair"><rect x="4" y="87" width="137" height="25" rx="2"/>
        <text x="9" y="105" class="crt-address" fill="#23251c">${esc(correct)}</text></g>`;
  }
  function plannedLogs() {
    return `<text x="5" y="15" class="crt-heading">Planned logs</text>
      <g class="phosphor-lines">
        <path d="M9 31h24v16H9z M20 47v5m-8 1h17 M115 62l16-7 16 7-16 7z M115 62v17l16 8 16-8V62 M131 69v18"/>
        <path class="crt-write" pathLength="1" d="M35 40h37v30h40"/>
      </g>
      <text x="5" y="68" class="crt-tag">WINDOWS</text>
      <text x="109" y="100" class="crt-tag">SPLUNK</text>
      <text x="5" y="118" class="crt-heading">${esc(windows.port)}</text>`;
  }
  const views = {network:schematic, dns:dnsRepair, logs:plannedLogs};
  function scan() {
    if (reduced.matches || typeof screen.animate !== "function") return;
    sweep?.cancel();
    sweep = screen.querySelector(".crt-sweep").animate([
      {transform:"translateY(0)",opacity:0},
      {opacity:.32,offset:.18},
      {transform:"translateY(148px)",opacity:0}
    ], {duration:740,easing:"ease-out"});
  }
  function showStation(announce) {
    const current = stations[station];
    picture.innerHTML = views[current.id]();
    if (typeof current.href === "string" && current.href.startsWith("#")) link.setAttribute("href", current.href);
    else link.removeAttribute("href");
    link.textContent = current.link;
    const next = stations[(station+1) % stations.length];
    tune.title = "Tune to "+next.title;
    controls.style.setProperty("--dial-angle",(station*50-50)+"deg");
    if (announce) document.getElementById("crt-status").textContent = "Monitor showing "+current.title+".";
    scan();
  }
  tune.addEventListener("click", () => {
    station = (station+1) % stations.length;
    showStation(true);
  });
  const bench = document.getElementById("workbench");
  bench.addEventListener("pointerenter", e => { if(e.pointerType==="mouse") scan(); });
  tune.addEventListener("focus",scan);
  reduced.addEventListener("change",()=>{if(reduced.matches) sweep?.cancel();});
  screen.removeAttribute("hidden");
  controls.hidden = false;
  showStation(false);
})();
