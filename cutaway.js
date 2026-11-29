function setupLogJourney() {
  const section = document.getElementById("signal-path");
  const panel = section.querySelector(".journey-panel");
  const canvas = document.getElementById("cutaway-drawing");
  const ctx = canvas.getContext("2d");
  const journey = LAB.logJourney;
  const route = LAB.routes.find(item => item.id === journey.route);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const printer = document.getElementById("slip-printer");
  const stops = document.getElementById("journey-stops");
  const caption = document.getElementById("model-caption");
  const clamp = n => Math.max(0, Math.min(1, n));
  let progress = 0;
  let active = -1;
  let manualAt = null;
  let frame = 0;
  let nearScene = true;
  let nearSlip = true;
  let colors = {};

  document.getElementById("journey-port").textContent = route.port;
  const buttons = journey.stops.map((stop, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "journey-stop";
    const title = document.createElement("strong");
    title.textContent = stop.label;
    const detail = document.createElement("small");
    detail.textContent = stop.note;
    title.id = "journey-stop-" + index;
    detail.id = "journey-detail-" + index;
    button.setAttribute("aria-labelledby", title.id);
    button.setAttribute("aria-describedby", detail.id);
    button.append(title, detail);
    button.addEventListener("click", () => {
      manualAt = window.scrollY;
      select(index / (journey.stops.length - 1));
    });
    stops.append(button);
    return button;
  });
  const phase = LAB.phases.find(p => p[0] === journey.changeRequestPhase);
  document.getElementById("slip-title").textContent = phase[1];
  document.getElementById("slip-state").innerHTML = badge(phase[2]);
  if (!ctx) canvas.hidden = true;
  section.hidden = false;
  printer.hidden = false;

  // A small orthographic model. World coordinates are [width, height, depth].
  // Paint opaque parts from the bottom up; the camera stays in the front-right quadrant.
  function renderModel(t, stop) {
    if (!ctx || !canvas.clientWidth) return;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    const density = Math.min(window.devicePixelRatio || 1, 2);
    const bw = Math.max(1, Math.round(width * density));
    const bh = Math.max(1, Math.round(height * density));
    if (canvas.width !== bw || canvas.height !== bh) {
      canvas.width = bw;
      canvas.height = bh;
    }
    const fit = Math.min(bw / 580, bh / 410);
    ctx.setTransform(fit, 0, 0, fit, bw / 2, bh / 2);
    ctx.clearRect(-bw / (2*fit), -bh / (2*fit), bw/fit, bh/fit);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    const open = reduced.matches ? 1 : t * t * (3 - 2 * t);
    const yaw = .43 + open * .22;
    const pitch = .43 + open * .09;
    const cos = Math.cos(yaw), sin = Math.sin(yaw);
    const rise = Math.sin(pitch), lift = Math.cos(pitch);
    const scale = 2.12 - open * .34;
    const origin = 52 + open * 56;
    function project([x,y,z]) {
      return [scale * (x*cos - z*sin), origin + scale*((x*sin + z*cos)*rise - y*lift)];
    }
    function line(points, ink, weight = 1, fill = null) {
      ctx.beginPath();
      points.forEach((point,i) => {
        const [x,y] = project(point);
        if (i) ctx.lineTo(x,y);
        else ctx.moveTo(x,y);
      });
      if (fill) {ctx.closePath(); ctx.fillStyle=fill; ctx.fill();}
      if (ink) {ctx.strokeStyle=ink; ctx.lineWidth=weight; ctx.stroke();}
    }
    function box(x,y,z,w,h,d,top,front,side) {
      const r=x+w, b=z+d, u=y+h;
      line([[r,y,z],[r,y,b],[r,u,b],[r,u,z]],colors.ink,1.2,side);
      line([[x,y,b],[r,y,b],[r,u,b],[x,u,b]],colors.ink,1.2,front);
      line([[x,u,z],[r,u,z],[r,u,b],[x,u,b]],colors.ink,1.2,top);
    }
    function faceText(label,x,y,z,size,ink) {
      const [ox,oy]=project([x,y,z]);
      ctx.save();
      ctx.transform(scale*cos,scale*sin*rise,0,scale*lift,ox,oy);
      ctx.fillStyle=ink;
      ctx.font='600 '+size+'px "IBM Plex Mono", monospace';
      ctx.fillText(label,0,0);
      ctx.restore();
    }
    function screw(x,y,z) {
      const [px,py]=project([x,y,z]);
      ctx.beginPath();ctx.ellipse(px,py,2.6,1.5,0,0,Math.PI*2);
      ctx.fillStyle=colors.metal;ctx.fill();ctx.strokeStyle=colors.ink;ctx.lineWidth=1;ctx.stroke();
      line([[x-1.1,y,z],[x+1.1,y,z]],colors.ink,.8);
    }

    // Registration rails on the drawing and a printed shadow underneath the chassis.
    for (let x=-120;x<=120;x+=30) line([[x,0,-65],[x,0,63]],colors.grid,.65);
    for (let z=-60;z<=60;z+=20) line([[-123,0,z],[123,0,z]],colors.grid,.65);
    ctx.save();ctx.globalAlpha=.2;
    line([[-87,0,-46],[102,0,-46],[102,0,40],[-87,0,40]],null,0,colors.ink);
    ctx.restore();
    [-73,66].forEach(x=>box(x,1,28,12,5,11,colors.component,colors.component,colors.ink));

    const shelf = [49+open*33,28+open*15,6];
    // Drawers follow their rails while the cover moves back to expose the boards.
    const depth = [open*9,open*23,open*14];
    function shiftDepth(z) {
      ctx.translate(-scale*z*sin,scale*z*cos*rise);
    }
    function tray(index) {
      ctx.save();
      shiftDepth(depth[index]);
      const y=shelf[index], h=index===2?17:14;
      // Metal sled, card edge, printed board and three rows of components.
      box(-89,y,-40,178,h,80,colors.light,colors.metal,colors.end);
      box(-83,y+h,-36,166,1.4,72,colors.board,colors.board,colors.end);
      const board=y+h+1.5;
      for(let i=0;i<7;i++) {
        const z=-29+i*6;
        line([[-78,board,z],[-48+i,board,z],[-36+i,board,z+5],[60,board,z+5]],colors.light,.8);
      }
      for(let i=0;i<3;i++) {
        const x=-42+i*28;
        box(x,board,-20,16,2.4,16,colors.component,colors.ink,colors.component);
        for(let j=1;j<16;j+=3) line([[x+j,board,-21],[x+j,board,-25]],colors.metal,1.5);
      }
      for(let i=0;i<8;i++) box(-38+i*10,board,13,5,1.4,7,colors.end,colors.component,colors.end);
      for(let i=0;i<11;i++) line([[89,y+4,-31+i*4],[89,y+h-3,-31+i*4]],colors.ink,1);
      line([[-84,y+2,40],[84,y+2,40]],colors.ink,.7);
      // A recessed nameplate and the connector on the front of each sled.
      line([[-80,y+3,40],[-27,y+3,40],[-27,y+h-2,40],[-80,y+h-2,40]],colors.ink,.9,colors.component);
      faceText(journey.stops[index].plate,-77,y+5.7,40.2,5.25,colors.light);
      for (let i=0;i<5;i++) line([[-17+i*5,y+5,40],[-17+i*5,y+h-4,40]],colors.ink,1.5);
      for(const x of [47,65]) box(x-4,y+3,40,9,6,3,colors.end,colors.ink,colors.component);
      const lamp = index===stop ? colors.signal : colors.component;
      line([[25,y+6,40],[32,y+6,40],[32,y+9,40],[25,y+9,40]],colors.ink,.7,lamp);
      line([[-65,board,26],[-53,board,26],[-45,board,18],[-45,board,5],[33,board,5]],colors.signal,1.8);
      screw(-78,board,29);screw(78,board,29);
      ctx.restore();
    }
    tray(2);tray(1);tray(0);

    const lid = shelf[0]+18+open*24;
    // The cover lifts off along the same guide pins as the removable trays.
    if(open>.02) {
      ctx.setLineDash([2,4]);
      for(const x of [-80,80]) line([[x,shelf[0]+16,-31],[x,lid,-31]],colors.component,.9);
      ctx.setLineDash([]);
    }
    ctx.save();
    shiftDepth(-28*open);
    box(-91,lid,-42,182,4,84,colors.light,colors.metal,colors.end);
    for (let i=0;i<16;i++) {
      const x=-62+i*4.4;
      line([[x,lid+4,-23],[x,lid+4,14]],colors.ink,1.65);
    }
    // Screen-printed lead and three pads on the lid.
    const ly=lid+4.15;
    line([[19,ly,20],[33,ly,20],[33,ly,-8],[59,ly,-8],[59,ly,-21]],colors.signal,3);
    for(const [x,z] of [[19,20],[59,-21],[33,4]])line([[x-2,ly,z-2],[x+2,ly,z-2],[x+2,ly,z+2],[x-2,ly,z+2]],colors.ink,.7,colors.signal);
    for(const x of [-83,83]) for(const z of [-34,34]) screw(x,ly,z);

    ctx.restore();

    // A continuous, reversible trace follows the patch leads between sockets.
    function lead(stage,x1,x2,amount) {
      const y1=shelf[stage]+6,y2=shelf[stage+1]+6;
      const p0=project([x1,y1,44+depth[stage]]), p1=project([x1+4,y1+1,77+depth[stage]]);
      const p2=project([x2+8,y2-5,79+depth[stage+1]]), p3=project([x2,y2,44+depth[stage+1]]);
      ctx.beginPath();ctx.moveTo(...p0);ctx.bezierCurveTo(...p1,...p2,...p3);
      ctx.strokeStyle=colors.ink;ctx.lineWidth=7;ctx.stroke();
      ctx.strokeStyle=colors.signal;ctx.lineWidth=4.3;ctx.stroke();
      if (amount >= 0 && amount <= 1) {
        const a=1-amount;
        const pos=p0.map((v,i)=>a*a*a*v+3*a*a*amount*p1[i]+3*a*amount*amount*p2[i]+amount**3*p3[i]);
        ctx.beginPath();ctx.arc(...pos,4,0,Math.PI*2);
        ctx.fillStyle=colors.light;ctx.fill();ctx.strokeStyle=colors.ink;ctx.lineWidth=1.5;ctx.stroke();
      }
    }
    const jackY=shelf[1]+6, jackZ=44+depth[1];
    line([[47,jackY,jackZ],[65,jackY,jackZ]],colors.component,3);
    lead(1,65,65,(t-.57)/.43);
    lead(0,47,47,t/.43);
    if(t>.43 && t<.57) {
      const pos=project([47+18*(t-.43)/.14,jackY,jackZ]);
      ctx.beginPath();ctx.arc(...pos,4,0,Math.PI*2);
      ctx.fillStyle=colors.light;ctx.fill();ctx.strokeStyle=colors.ink;ctx.lineWidth=1.5;ctx.stroke();
    }
  }

  function refreshPalette() {
    const css=getComputedStyle(section);
    for(const [key,token] of Object.entries({
      ink:"plot-ink",grid:"plot-grid",metal:"metal",light:"metal-light",
      end:"metal-end",board:"board",component:"component",signal:"signal"
    })) colors[key]=css.getPropertyValue("--"+token).trim();
  }
  function select(value, force=false) {
    const t=Math.round(clamp(value)*300)/300;
    if(!force && t===progress && active>=0) return;
    progress=t;
    const index=Math.round(t*(buttons.length-1));
    if(index!==active) {
      buttons.forEach((button,i)=>button.setAttribute("aria-pressed",String(i===index)));
      caption.textContent=journey.stops[index].label+" · "+route.port;
      document.getElementById("journey-mobile-note").textContent=journey.stops[index].note;
      active=index;
    }
    renderModel(t,index);
  }
  function update() {
    frame=0;
    if(document.getElementById("home").hidden) return;
    if(nearSlip && !reduced.matches) {
      const top=printer.getBoundingClientRect().top;
      const feed=clamp((innerHeight*.95-top)/(innerHeight*.55));
      printer.style.setProperty("--feed",(Math.round((feed-1)*34)*2)+"px");
      printer.style.setProperty("--tilt",(1.5-feed*3).toFixed(2)+"deg");
    }
    if(!nearScene || reduced.matches) return;
    if(manualAt!==null && Math.abs(scrollY-manualAt)<4) return;
    manualAt=null;
    const rect=section.getBoundingClientRect();
    const inset=parseFloat(getComputedStyle(section).paddingTop);
    if(getComputedStyle(panel).position==="sticky") {
      const travel=Math.max(1,rect.height-panel.offsetHeight-inset*2);
      select((parseFloat(getComputedStyle(panel).top)-rect.top-inset)/travel);
    } else {
      select((innerHeight*.7-rect.top)/Math.max(1,rect.height-innerHeight*.15));
    }
  }
  function schedule() {
    if(!frame && (nearScene || nearSlip) && !reduced.matches) frame=requestAnimationFrame(update);
  }
  function layout() {
    if(section.getClientRects().length===0) return;
    section.classList.toggle("can-pin",panel.offsetHeight < innerHeight*.89);
    select(progress,true);
    schedule();
  }
  if("IntersectionObserver" in window) {
    const observer=new IntersectionObserver(entries=>{
      for(const entry of entries) {
        if(entry.target===section) nearScene=entry.isIntersecting;
        else nearSlip=entry.isIntersecting;
      }
      schedule();
    },{rootMargin:"100px"});
    observer.observe(section);observer.observe(printer);
  }
  window.addEventListener("scroll",schedule,{passive:true});
  window.addEventListener("resize",layout);
  window.addEventListener("hashchange",schedule);
  reduced.addEventListener("change",()=>{manualAt=null;layout();});
  new MutationObserver(()=>{refreshPalette();select(progress,true);})
    .observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
  if("ResizeObserver" in window) new ResizeObserver(layout).observe(panel);
  refreshPalette();
  select(0,true);
  layout();
  if(document.fonts) document.fonts.ready.then(layout);
}
