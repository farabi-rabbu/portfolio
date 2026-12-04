document.documentElement.classList.add("js");

// Selectors
const menu = document.querySelector("#menu-btn");
const header = document.querySelector(".header");
const themeToggler = document.querySelector("#theme-toggler");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Matrix Rain Animation (optimized)
function initMatrixRain() {
  const canvas = document.getElementById('matrix-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=[]{}|;:,.<>?';
  const fontSize = 14;
  const columns = width / fontSize;
  const drops = [];

  for (let i = 0; i < columns; i++) {
    drops[i] = Math.random() * -100;
  }

  let isRunning = true;

  function draw() {
    if (!isRunning) return;

    ctx.fillStyle = 'rgba(5, 5, 5, 0.05)';
    ctx.fillRect(0, 0, width, height);

    ctx.fillStyle = '#00ff41';
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < drops.length; i++) {
      const text = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillText(text, i * fontSize, drops[i] * fontSize);

      if (drops[i] * fontSize > height && Math.random() > 0.975) {
        drops[i] = 0;
      }
      drops[i]++;
    }
  }

  // Slower interval for better performance
  const intervalId = setInterval(draw, 100);

  // Stop animation when not in viewport
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      isRunning = entry.isIntersecting;
    });
  }, { threshold: 0 });
  observer.observe(canvas);

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });
}

// Typing Animation for Hero Section (optimized)
function initTypingAnimation() {
  const typingElement = document.querySelector('.typing-text');
  if (!typingElement) return;

  const roles = [
    'ETHICAL HACKER',
    'SOC ANALYST',
    'SECURITY RESEARCHER',
    'THREAT HUNTER',
    'PENETRATION TESTER'
  ];

  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;
  let isRunning = true;

  function type() {
    if (!isRunning) return;

    const currentRole = roles[roleIndex];

    if (isDeleting) {
      typingElement.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      typingElement.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      isDeleting = true;
      typingSpeed = 2000;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typingSpeed = 500;
    }

    setTimeout(type, typingSpeed);
  }

  // Stop when not in viewport
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      isRunning = entry.isIntersecting;
      if (isRunning) type();
    });
  }, { threshold: 0 });
  observer.observe(typingElement);

  type();
}

// Toggle menu functionality
menu.addEventListener("click", () => {
  menu.classList.toggle("fa-times");
  header.classList.toggle("active");
});

// Close menu on scroll + scroll progress bar
const progressBar = document.getElementById("scroll-progress");
window.addEventListener(
  "scroll",
  () => {
    menu.classList.remove("fa-times");
    header.classList.remove("active");
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && max > 0) {
      progressBar.style.width = (window.scrollY / max) * 100 + "%";
    }
  },
  { passive: true }
);

// Theme toggle functionality
themeToggler.addEventListener("click", () => {
  themeToggler.classList.toggle("fa-sun");
  document.body.classList.toggle("active");
});

// Typing animation
const typedElement = document.querySelector(".typed");
if (typedElement) {
  const typedStrings = typedElement.getAttribute("data-typed-items").split(",");
  new Typed(".typed", {
    strings: typedStrings,
    loop: true,
    typeSpeed: 100,
    backSpeed: 50,
    backDelay: 100,
  });
}

/* ------------------------------------------------------------------
   Reveal on scroll, counters, scrollspy, lightbox
------------------------------------------------------------------- */
let revealObserver = null;
function observeReveals() {
  const items = document.querySelectorAll(".reveal:not(.in)");
  if (!("IntersectionObserver" in window) || reduceMotion) {
    items.forEach((i) => i.classList.add("in"));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
  }
  items.forEach((i) => revealObserver.observe(i));
}

function setupCounters() {
  const counters = document.querySelectorAll("[data-count]");
  if (!("IntersectionObserver" in window) || reduceMotion) return;
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const node = entry.target;
        const target = parseInt(node.dataset.count, 10);
        const start = performance.now();
        const duration = 2000;
        const tick = (now) => {
          const p = Math.min((now - start) / duration, 1);
          const easeOut = 1 - Math.pow(1 - p, 3);
          node.textContent = Math.round(target * easeOut) + (node.dataset.suffix || "");
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.unobserve(node);
      });
    },
    { threshold: 0.6 }
  );
  counters.forEach((c) => io.observe(c));
}

function setupScrollSpy() {
  const links = [...document.querySelectorAll(".header .navbar a")];
  const map = links
    .map((a) => ({ a, target: document.querySelector(a.getAttribute("href")) }))
    .filter((x) => x.target);
  const onScroll = () => {
    const y = window.scrollY + window.innerHeight * 0.35;
    let current = map[0];
    map.forEach((m) => {
      if (m.target.getBoundingClientRect().top + window.scrollY <= y) current = m;
    });
    links.forEach((l) => l.classList.toggle("active", current && l === current.a));
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function setupLightbox() {
  const box = document.getElementById("lightbox");
  if (!box) return;
  const big = box.querySelector("img");
  document.addEventListener("click", (e) => {
    const tile = e.target.closest(".about .box-container .boxes, .project__gallery img");
    if (!tile) return;
    const img = tile.tagName === "IMG" ? tile : tile.querySelector("img");
    if (!img) return;
    big.src = img.currentSrc || img.src;
    box.classList.add("open");
  });
  box.addEventListener("click", () => box.classList.remove("open"));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") box.classList.remove("open");
    if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("boxes")) {
      e.preventDefault();
      e.target.click();
    }
  });
}

/* ------------------------------------------------------------------
   Colour palettes (accent colours are CSS variables, canvases read them)
------------------------------------------------------------------- */
const PALETTES = {
  matrix: { a: "44, 214, 38", b: "25, 227, 197" },
  ocean: { a: "56, 189, 248", b: "129, 140, 248" },
  violet: { a: "168, 85, 247", b: "244, 114, 182" },
  sunset: { a: "251, 146, 60", b: "244, 63, 94" },
};
const ACC = { ...PALETTES.matrix };
function readAccent() {
  const cs = getComputedStyle(document.documentElement);
  ACC.a = cs.getPropertyValue("--ac1").trim() || ACC.a;
  ACC.b = cs.getPropertyValue("--ac2").trim() || ACC.b;
}
function setPalette(name, save = true) {
  const pal = PALETTES[name];
  if (!pal) return false;
  document.documentElement.style.setProperty("--ac1", pal.a);
  document.documentElement.style.setProperty("--ac2", pal.b);
  readAccent();
  if (save) { try { localStorage.setItem("palette", name); } catch (e) {} }
  return true;
}
function setupPalette() {
  const box = document.getElementById("palette");
  const fab = document.getElementById("palette-fab");
  if (!box || !fab) return;
  let saved = null;
  try { saved = localStorage.getItem("palette"); } catch (e) {}
  if (saved) setPalette(saved, false);
  fab.addEventListener("click", () => box.classList.toggle("open"));
  box.querySelectorAll("[data-p]").forEach((b) =>
    b.addEventListener("click", () => { setPalette(b.dataset.p); })
  );
  document.addEventListener("click", (e) => { if (!box.contains(e.target)) box.classList.remove("open"); });
}

/* ------------------------------------------------------------------
   Hero background: connected-node network (dots joined by lines,
   lines also reach out to the mouse). Colours follow the palette.
------------------------------------------------------------------- */
function setupNetwork() {
  const canvas = document.getElementById("net-bg");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const host = canvas.parentElement;
  const content = host.querySelector(".content");
  let w = 0, h = 0, pts = [], raf = null, visible = true;
  const mouse = { x: -999, y: -999 };

  function resize() {
    const r = host.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = r.width; h = r.height;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(Math.round((w * h) / 15000), 90);
    pts = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
      r: Math.random() * 1.6 + 0.8,
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    ctx.lineWidth = 1;
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      if (!reduceMotion) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${ACC.a}, 0.85)`;
      ctx.fill();
      for (let j = i + 1; j < pts.length; j++) {
        const q = pts[j];
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 130) {
          ctx.strokeStyle = `rgba(${ACC.b}, ${0.25 * (1 - d / 130)})`;
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
      const dm = Math.hypot(p.x - mouse.x, p.y - mouse.y);
      if (dm < 170) {
        ctx.strokeStyle = `rgba(${ACC.a}, ${0.5 * (1 - dm / 170)})`;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
    }
    if (visible && !reduceMotion) raf = requestAnimationFrame(draw);
  }

  host.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect();
    mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    if (content && !reduceMotion) {
      content.style.setProperty("--px", ((mouse.x / r.width) - 0.5) * 2);
      content.style.setProperty("--py", ((mouse.y / r.height) - 0.5) * 2);
    }
  });
  host.addEventListener("pointerleave", () => {
    mouse.x = mouse.y = -999;
    if (content) { content.style.setProperty("--px", 0); content.style.setProperty("--py", 0); }
  });
  window.addEventListener("resize", () => { resize(); if (reduceMotion) draw(); });

  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(draw);
      if (!visible) { cancelAnimationFrame(raf); raf = null; }
    }).observe(host);
  }
  resize();
  draw();
}

/* ------------------------------------------------------------------
   Cards: cursor spotlight + subtle 3D tilt (delegated, works for
   cards created later such as blog posts)
------------------------------------------------------------------- */
function setupCardFx() {
  const sel = ".tl-company, .project, .ach-tile, .ach-voice, .edu-card";
  document.addEventListener("pointermove", (e) => {
    const card = e.target.closest && e.target.closest(sel);
    if (!card) return;
    const r = card.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const xPercent = (x / r.width) * 100;
    const yPercent = (y / r.height) * 100;
    card.style.setProperty("--mx", xPercent + "%");
    card.style.setProperty("--my", yPercent + "%");
    if (card.classList.contains("tilt") && !reduceMotion && e.pointerType !== "touch") {
      card.style.setProperty("--rx", ((y / r.height) - 0.5) * -8 + "deg");
      card.style.setProperty("--ry", ((x / r.width) - 0.5) * 8 + "deg");
    }
  });
  document.addEventListener("pointerout", (e) => {
    const card = e.target.closest && e.target.closest(".tilt");
    if (card && !card.contains(e.relatedTarget)) {
      card.style.setProperty("--rx", "0deg");
      card.style.setProperty("--ry", "0deg");
    }
  });
}

/* ------------------------------------------------------------------
   Boot sequence (always shows on page load)
------------------------------------------------------------------- */
function setupBoot() {
  const boot = document.getElementById("boot");
  if (!boot) return;

  const log = document.getElementById("boot-log");
  const fill = document.getElementById("boot-fill");
  const lines = [
    "> initialising farabi.sys v2.0",
    "> loading modules ........ soc | security-monitoring | iam | hardening",
    "> mapping attack surface ........ done",
    "> hardening systems ........ done",
    "> establishing secure channel ........ OK",
    "> ACCESS GRANTED",
  ];
  let i = 0, finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    boot.classList.add("done");
  };
  const next = () => {
    if (finished) return;
    if (i < lines.length) {
      log.textContent += (i ? "\n" : "") + lines[i];
      i++;
      fill.style.width = Math.round((i / lines.length) * 100) + "%";
      setTimeout(next, i === lines.length ? 650 : 330);
    } else {
      finish();
    }
  };
  boot.addEventListener("click", finish);
  window.addEventListener("keydown", finish, { once: true });
  next();
}

/* ------------------------------------------------------------------
   Small helpers: ghost headings, back-to-top, depth on cards
------------------------------------------------------------------- */
function setupExtras() {
  document.querySelectorAll(".heading").forEach((h) => {
    if (h.closest(".home")) return;
    const t = ((h.querySelector("span") || h).textContent || "").trim();
    if (t && t.length < 22) h.setAttribute("data-ghost", t);
  });
  document.querySelectorAll(".services .box, .about .row .box-container .box").forEach((c) => c.classList.add("reveal", "tilt"));
  const top = document.getElementById("to-top");
  if (top) {
    window.addEventListener("scroll", () => top.classList.toggle("show", window.scrollY > 700), { passive: true });
    top.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }
}

/* ------------------------------------------------------------------
   Skill sphere: draggable 3D word globe
------------------------------------------------------------------- */
function setupOrbit() {
  const canvas = document.getElementById("orbit-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const tip = document.getElementById("orbit-tip");
  const GROUPS = {
    intel: { label: "Security Monitoring", color: () => ACC.a },
    soc: { label: "SOC & Hardening", color: () => ACC.b },
    web3: { label: "IAM & Access", color: () => "167, 139, 250" },
    tools: { label: "Tools & Network", color: () => "251, 191, 36" },
  };
  const WORDS = {
    intel: ["Security Monitoring", "Windows Event Logs", "Linux journald", "Audit Policy", "Evidence Collection", "Firewall Logging"],
    soc: ["SOC", "System Hardening", "SSH Hardening", "Attack Surface Reduction", "UFW Firewall", "File Permissions"],
    web3: ["IAM", "Least Privilege", "User Lifecycle", "Group-based Access", "Privileged Accounts", "Access Permissions"],
    tools: ["NMap", "Wireshark", "tcpdump", "PowerShell", "Bash", "Python", "TCP/IP", "DNS"],
  };
  const tags = [];
  Object.keys(WORDS).forEach((g) => WORDS[g].forEach((t) => tags.push({ t, g })));
  // spread groups evenly over the sphere by shuffling deterministically
  tags.sort((a, b) => ((a.t.length * 7919) % 31) - ((b.t.length * 7919) % 31) || a.t.localeCompare(b.t));
  tags.forEach((tg, i) => {
    const y = 1 - ((i + 0.5) / tags.length) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = Math.PI * (3 - Math.sqrt(5)) * i;
    tg.p = [Math.cos(th) * r, y, Math.sin(th) * r];
  });

  let w = 0, h = 0, raf = null, visible = false, filter = "all", hover = null;
  const st = { rotY: 0, rotX: 0.25, vel: 0.004, dragging: false, lx: 0, ly: 0, mx: -999, my: -999, inside: false };

  function resize() {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = r.width; h = r.height;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function rot(p) {
    const cy = Math.cos(st.rotY), sy = Math.sin(st.rotY), cx = Math.cos(st.rotX), sx = Math.sin(st.rotX);
    let x = p[0] * cy + p[2] * sy, z = -p[0] * sy + p[2] * cy;
    const y = p[1] * cx - z * sx; z = p[1] * sx + z * cx;
    return [x, y, z];
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    const R = Math.min(w * 0.34, h * 0.43), cx = w / 2, cy = h / 2, scale = Math.min(1.15, w / 760);
    if (!st.dragging && !reduceMotion) {
      st.rotY += st.vel * (st.inside ? 0.25 : 1);
      st.vel += (0.004 - st.vel) * 0.03;
    }
    // sphere shell
    const g = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R * 1.05);
    g.addColorStop(0, `rgba(${ACC.a}, 0.10)`); g.addColorStop(1, `rgba(${ACC.b}, 0.02)`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R * 1.02, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = `rgba(${ACC.a}, 0.22)`; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(cx, cy, R * 1.02, 0, Math.PI * 2); ctx.stroke();
    for (let k = 0; k < 3; k++) {          // equator rings
      ctx.beginPath();
      for (let i = 0; i <= 80; i++) {
        const a = (i / 80) * Math.PI * 2;
        const q = rot(k === 0 ? [Math.cos(a), 0, Math.sin(a)] : k === 1 ? [Math.cos(a), Math.sin(a), 0] : [0, Math.cos(a), Math.sin(a)]);
        const px = cx + q[0] * R * 1.02, py = cy - q[1] * R * 1.02;
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py);
      }
      ctx.strokeStyle = `rgba(${ACC.b}, 0.12)`; ctx.stroke();
    }

    const proj = tags.map((tg) => { const q = rot(tg.p); return { tg, x: cx + q[0] * R, y: cy - q[1] * R, z: q[2] }; });
    proj.sort((a, b) => a.z - b.z);

    // hover detection (front-facing tags only)
    hover = null;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    const boxes = proj.map((o) => {
      const depth = (o.z + 1) / 2;
      const size = (11 + 8 * depth) * scale;
      ctx.font = `600 ${size}px Poppins, "Segoe UI", sans-serif`;
      const tw = ctx.measureText(o.tg.t).width;
      return { o, depth, size, tw };
    });
    for (let i = boxes.length - 1; i >= 0; i--) {
      const b = boxes[i];
      if (b.o.z > -0.15 && Math.abs(st.mx - b.o.x) < b.tw / 2 + 6 && Math.abs(st.my - b.o.y) < b.size / 2 + 6) { hover = b; break; }
    }

    // lines from hovered tag to same-group tags
    if (hover) {
      ctx.lineWidth = 1;
      boxes.forEach((b) => {
        if (b !== hover && b.o.tg.g === hover.o.tg.g && b.o.z > -0.3) {
          ctx.strokeStyle = `rgba(${GROUPS[b.o.tg.g].color()}, ${0.15 + 0.35 * b.depth})`;
          ctx.beginPath(); ctx.moveTo(hover.o.x, hover.o.y); ctx.lineTo(b.o.x, b.o.y); ctx.stroke();
        }
      });
    }

    boxes.forEach((b) => {
      const { o, depth, size } = b;
      const match = filter === "all" || filter === o.tg.g;
      const col = GROUPS[o.tg.g].color();
      let alpha = (0.22 + 0.78 * depth) * (match ? 1 : 0.14);
      if (hover) alpha *= b === hover || b.o.tg.g === hover.o.tg.g ? 1 : 0.35;
      ctx.font = `${b === hover ? 700 : 600} ${size * (b === hover ? 1.18 : 1)}px Poppins, "Segoe UI", sans-serif`;
      if (match && depth > 0.55) { ctx.shadowColor = `rgba(${col}, 0.8)`; ctx.shadowBlur = 10 * depth; }
      ctx.fillStyle = `rgba(${col}, ${Math.min(1, alpha)})`;
      ctx.fillText(o.tg.t, o.x, o.y);
      ctx.shadowBlur = 0;
    });

    if (tip) {
      if (hover) {
        tip.textContent = GROUPS[hover.o.tg.g].label;
        tip.style.left = hover.o.x + "px"; tip.style.top = hover.o.y + "px"; tip.style.opacity = 1;
      } else tip.style.opacity = 0;
    }
    canvas.style.cursor = st.dragging ? "grabbing" : hover ? "pointer" : "grab";
    if (visible && !reduceMotion) raf = requestAnimationFrame(draw);
  }

  canvas.addEventListener("pointerdown", (e) => { st.dragging = true; st.lx = e.clientX; st.ly = e.clientY; canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener("pointermove", (e) => {
    const r = canvas.getBoundingClientRect(); st.mx = e.clientX - r.left; st.my = e.clientY - r.top; st.inside = true;
    if (st.dragging) {
      const dx = e.clientX - st.lx, dy = e.clientY - st.ly;
      st.rotY += dx * 0.007; st.vel = dx * 0.0018; st.rotX = Math.max(-1.2, Math.min(1.2, st.rotX + dy * 0.005));
      st.lx = e.clientX; st.ly = e.clientY;
      if (reduceMotion) draw();
    }
  });
  const end = () => { st.dragging = false; };
  canvas.addEventListener("pointerup", end);
  canvas.addEventListener("pointercancel", end);
  canvas.addEventListener("pointerleave", () => { st.inside = false; st.mx = st.my = -999; end(); });
  window.addEventListener("resize", () => { resize(); if (reduceMotion) draw(); });

  document.querySelectorAll("#orbit-filters .pill").forEach((btn) =>
    btn.addEventListener("click", () => {
      document.querySelectorAll("#orbit-filters .pill").forEach((x) => x.classList.remove("active"));
      btn.classList.add("active");
      filter = btn.dataset.g;
      if (reduceMotion) draw();
    })
  );

  resize();
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(draw);
      if (!visible) { cancelAnimationFrame(raf); raf = null; }
    }, { threshold: 0.05 }).observe(canvas);
  } else { visible = true; draw(); }
  draw();
}

/* ------------------------------------------------------------------
   Matrix rain (Konami code or `matrix` command)
------------------------------------------------------------------- */
function startMatrix(ms = 9000) {
  if (document.getElementById("matrix-rain")) return;
  const c = document.createElement("canvas");
  c.id = "matrix-rain";
  document.body.appendChild(c);
  const ctx = c.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  c.width = innerWidth * dpr; c.height = innerHeight * dpr; ctx.scale(dpr, dpr);
  const size = 16, cols = Math.ceil(innerWidth / size);
  const drops = Array.from({ length: cols }, () => Math.random() * -40);
  const glyphs = "01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホ<>/{}[]$#%";
  let raf, alive = true;
  const stop = () => { alive = false; cancelAnimationFrame(raf); c.remove(); document.removeEventListener("keydown", onKey); };
  const onKey = (e) => { if (e.key === "Escape") stop(); };
  document.addEventListener("keydown", onKey);
  c.addEventListener("click", stop);
  setTimeout(() => alive && stop(), ms);
  (function frame() {
    if (!alive) return;
    ctx.fillStyle = "rgba(0, 0, 0, 0.12)"; ctx.fillRect(0, 0, innerWidth, innerHeight);
    ctx.font = `${size}px monospace`;
    drops.forEach((d, i) => {
      const ch = glyphs[Math.floor(Math.random() * glyphs.length)];
      ctx.fillStyle = Math.random() > 0.96 ? "#fff" : `rgb(${ACC.a})`;
      ctx.fillText(ch, i * size, d * size);
      if (d * size > innerHeight && Math.random() > 0.975) drops[i] = 0;
      drops[i] += 1;
    });
    raf = requestAnimationFrame(frame);
  })();
}
function setupKonami() {
  const seq = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let pos = 0;
  document.addEventListener("keydown", (e) => {
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    pos = k === seq[pos] ? pos + 1 : k === seq[0] ? 1 : 0;
    if (pos === seq.length) { pos = 0; startMatrix(); }
  });
}

/* ------------------------------------------------------------------
   Interactive terminal
------------------------------------------------------------------- */
function setupTerminal() {
  const body = document.getElementById("term-body");
  const input = document.getElementById("term-input");
  if (!body || !input) return;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hist = []; let hi = 0;
  const print = (html, cls = "") => {
    const d = document.createElement("div");
    d.className = "ln " + cls; d.innerHTML = html; body.appendChild(d);
    body.scrollTop = body.scrollHeight;
  };
  const rows = (arr) => arr.forEach((l) => print(l));

  const links = () => [...document.querySelectorAll(".home .share a")].map((a) => a.href).filter((h) => /^https?:/.test(h));

  const COMMANDS = {
    help: () => rows([
      '<span class="hl">Available commands</span>',
      "  whoami         who am I",
      "  skills         what I work with",
      "  experience     where I have worked",
      "  education      where I studied",
      "  projects       things I have built or led",
      "  achievements   highlights",
      "  contact        how to reach me",
      "  neofetch       system summary",
      "  theme &lt;name&gt;   matrix | ocean | violet | sunset",
      "  matrix         digital rain",
      "  clear          clear the screen",
      '<span class="dim">psst: there are a few hidden commands, and the Konami code works too.</span>',
    ]),
    whoami: () => rows([
      '<span class="ok">Shariful Islam Farabi</span> - cybersecurity professional',
      "Focus: SOC operations, security monitoring, system hardening, IAM, and network security.",
      "Currently: Internship on Cyber Security at Bangladesh Computer Council (BCC), BGD e-GOV CIRT.",
      "Previously: IT Officer at Techno Drugs Ltd. (2026).",
    ]),
    skills: () => rows([
      '<span class="hl">Security Monitoring</span>  Windows Event Logs, Linux journald, audit policy, evidence collection, firewall logging',
      '<span class="hl">SOC &amp; Hardening</span>     system hardening, SSH hardening, attack surface reduction, UFW firewall, file permissions',
      '<span class="hl">IAM &amp; Access</span>        least privilege, user lifecycle, group-based access, privileged accounts, access permissions',
      '<span class="hl">Tools &amp; Network</span>     NMap, Wireshark, tcpdump, PowerShell, Bash, Python, TCP/IP, DNS',
    ]),
    experience: () => rows([
      '<span class="ok">2026 - now</span>    Bangladesh Computer Council (BCC), BGD e-GOV CIRT  Internship on Cyber Security',
      '<span class="ok">2026</span>          Techno Drugs Ltd.    IT Officer',
    ]),
    education: () => rows([
      "2023   International University of Business Agriculture and Technology (IUBAT) - B.Sc. in CSE",
      "2017   Cumilla Mahanagar College - HSC (Science)",
      "2015   Suruj Memorial High School & College - SSC (Science)",
    ]),
    projects: () => rows([
      '<span class="hl">Security Hardening</span>  Applied least privilege, system hardening, and security monitoring in lab environments.',
    ]),
    achievements: () => rows([
      "- 1+ years of internship and work experience",
      "- Managed access for 50-100 user pharmaceutical facility",
      "- Pursuing CompTIA Security+ certification",
    ]),
    contact: () => {
      rows(['Scroll to the contact form below, or find me here:']);
      links().forEach((h) => print(`  <a href="${esc(h)}" target="_blank" rel="noopener">${esc(h)}</a>`));
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    },
    neofetch: () => rows([
      '<span class="ok">  ___  _  __ _____</span>    <span class="hl">farabi</span>@<span class="hl">portfolio</span>',
      '<span class="ok"> / _ \\| |/ /|_   _|</span>   -----------------------',
      '<span class="ok">/ /_\\ \\ \' /   | |</span>     <span class="hl">Role</span>:     Jr. SOC Analyst',
      '<span class="ok">|  _  | . \\   | |</span>     <span class="hl">Focus</span>:    SOC / Security Monitoring / Hardening',
      '<span class="ok">|_| |_|_|\\_\\  |_|</span>     <span class="hl">Cert</span>:     CompTIA Security+ (in progress)',
      "                          <span class=\"hl\">Shell</span>:    farabi-sh",
      "                          <span class=\"hl\">Theme</span>:    " + (document.documentElement.style.getPropertyValue("--ac1") ? "custom" : "matrix"),
    ]),
    ls: () => print("whoami  skills  experience  education  projects  achievements  contact  resume.pdf"),
    "cat resume.pdf": () => { print("Opening resume.pdf ..."); window.open("Shariful Islam Farabi SOC.pdf", "_blank"); },
    resume: () => COMMANDS["cat resume.pdf"](),
    matrix: () => { print("Wake up, Neo ...", "ok"); startMatrix(); },
    date: () => print(new Date().toString()),
    "sudo hire-me": () => {
      print("[sudo] password for recruiter: ********", "dim");
      setTimeout(() => { print("Access granted. Opening contact form ...", "ok"); document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }); }, 500);
    },
    "rm -rf /": () => print("rm: it is dangerous to operate recursively on '/'. Nice try, though.", "warn"),
    exit: () => print("There is no escape. Try 'clear'.", "dim"),
  };

  function run(raw) {
    const cmd = raw.trim();
    print(`<span class="ok">farabi@portfolio:~$</span> <span class="cmd">${esc(cmd)}</span>`);
    if (!cmd) return;
    hist.push(cmd); hi = hist.length;
    const lower = cmd.toLowerCase();
    if (lower === "clear") { body.innerHTML = ""; return; }
    if (lower.startsWith("echo ")) { print(esc(cmd.slice(5))); return; }
    if (lower.startsWith("theme")) {
      const name = lower.split(/\s+/)[1];
      if (setPalette(name)) print(`Theme set to <span class="hl">${esc(name)}</span>.`);
      else print("Usage: theme matrix | ocean | violet | sunset", "warn");
      return;
    }
    if (COMMANDS[lower]) { COMMANDS[lower](); return; }
    print(`command not found: ${esc(cmd.split(" ")[0])}. Type <span class="hl">help</span>.`, "err");
  }

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { run(input.value); input.value = ""; }
    else if (e.key === "ArrowUp") { if (hi > 0) { hi--; input.value = hist[hi]; } e.preventDefault(); }
    else if (e.key === "ArrowDown") { if (hi < hist.length - 1) { hi++; input.value = hist[hi]; } else { hi = hist.length; input.value = ""; } e.preventDefault(); }
    else if (e.key === "Tab") {
      e.preventDefault();
      const m = Object.keys(COMMANDS).filter((k) => k.startsWith(input.value.toLowerCase()));
      if (m.length === 1) input.value = m[0];
    }
    e.stopPropagation();   // keep Konami listener and others out of typing
  });
  document.querySelectorAll("#term-quick [data-cmd]").forEach((b) => b.addEventListener("click", () => run(b.dataset.cmd)));
  document.getElementById("term").addEventListener("click", () => input.focus({ preventScroll: true }));

  print('<span class="ok">farabi-sh v2.0</span> - type <span class="hl">help</span> to see what I can do.');
  // auto-demo when the terminal first scrolls into view
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver((en) => {
      if (!en[0].isIntersecting) return;
      io.disconnect();
      let i = 0; const demo = "whoami";
      const t = setInterval(() => {
        if (document.activeElement === input && input.value) { clearInterval(t); return; }
        input.value = demo.slice(0, ++i);
        if (i === demo.length) { clearInterval(t); setTimeout(() => { if (input.value === demo) { run(demo); input.value = ""; } }, 350); }
      }, 110);
    }, { threshold: 0.6 });
    io.observe(document.getElementById("term"));
  }
}

function setupServiceFilters() {
  const pills = document.querySelectorAll("#svc-filters .pill");
  const cards = document.querySelectorAll("#svc-grid .svc");
  pills.forEach((pill) =>
    pill.addEventListener("click", () => {
      pills.forEach((x) => x.classList.remove("active"));
      pill.classList.add("active");
      const c = pill.dataset.c;
      cards.forEach((card) => {
        const show = c === "all" || card.dataset.cat === c;
        card.classList.toggle("is-hidden", !show);
        if (show) card.classList.add("in");
      });
    })
  );
}

document.addEventListener("DOMContentLoaded", setupBoot);

// Everything that needs the page to be ready
window.onload = () => {
  document.body.classList.add("active");
  initMatrixRain(); // Initialize Matrix rain
  initTypingAnimation(); // Initialize typing animation
  observeReveals();
  setupCounters();
  setupScrollSpy();
  setupLightbox();
  readAccent();
  setupPalette();
  setupExtras();
  observeReveals();
  setupCardFx();
  setupOrbit();
  setupServiceFilters();
  setupTerminal();
  setupKonami();
};

console.log("JavaScript loaded successfully.");
