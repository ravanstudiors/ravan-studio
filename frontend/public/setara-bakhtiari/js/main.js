document.documentElement.classList.add("js");

const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

document.addEventListener("DOMContentLoaded", () => {
  initWrap();
  initNav();
  initReveal();
  initTabs();
  initHighlighter();
  initFolders();
  initPixelPortrait();
  initContact();
  document.querySelectorAll(".year").forEach((el) => (el.textContent = new Date().getFullYear()));
});

/* ---------- nav: take the colours of whatever is under it ---------- */
function initNav() {
  const nav = document.querySelector(".nav");
  if (!nav) return;
  const hero = document.querySelector(".hero");
  const themed = [...document.querySelectorAll("main [data-theme]")];
  const navLinks = [...nav.querySelectorAll('.nav-links a[href^="#"]')];

  function update() {
    const probe = nav.offsetHeight / 2;
    let current = themed[0];
    for (const el of themed) if (el.getBoundingClientRect().top <= probe) current = el;
    if (current) nav.dataset.theme = current.dataset.theme;
    // solid as soon as the page moves, so the links never sit faded over the hero
    nav.classList.toggle("is-solid", !hero || scrollY > 8);

    const mid = innerHeight * 0.4;
    navLinks.forEach((a) => {
      const sec = document.querySelector(a.getAttribute("href"));
      if (!sec) return;
      const r = sec.getBoundingClientRect();
      a.setAttribute("aria-current", r.top <= mid && r.bottom > mid ? "true" : "false");
    });
  }
  let ticking = false;
  addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { update(); ticking = false; });
  }, { passive: true });
  addEventListener("resize", update);
  update();

  const toggle = nav.querySelector(".nav-toggle");
  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.style.overflow = open ? "hidden" : "";
  };
  toggle.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  nav.querySelectorAll(".nav-links a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });
}

/* ---------- scroll reveal ---------- */
function initReveal() {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      io.unobserve(e.target);
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".reveal").forEach((el) => {
    // stagger siblings that enter together, e.g. the paintings on the wall
    const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
    el.style.transitionDelay = `${Math.min(siblings.indexOf(el), 6) * 90}ms`;
    io.observe(el);
  });
}

/* ---------- experience tabs ---------- */
function initTabs() {
  const tabs = [...document.querySelectorAll(".jobs-tabs [role=tab]")];
  function select(tab, focus) {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => select(tab));
    tab.addEventListener("keydown", (e) => {
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      select(tabs[(i + step + tabs.length) % tabs.length], true);
    });

    // phones show the jobs as a list that unfolds instead of tabs
    const job = document.getElementById(tab.getAttribute("aria-controls"));
    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "job-toggle";
    const name = document.createElement("b"), role = document.createElement("span");
    name.textContent = tab.textContent;
    role.textContent = job.querySelector("h3").firstChild.textContent.trim();
    toggle.append(name, role);
    const setOpen = (open) => {
      job.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    };
    toggle.addEventListener("click", () => setOpen(!job.classList.contains("is-open")));
    setOpen(i === 0);
    job.prepend(toggle);
  });
}

/* ---------- intro: the wrapped letter. Peel the seal, the paper opens ---------- */
function initWrap() {
  const root = document.documentElement;
  const wrap = document.getElementById("wrap");
  if (!wrap || !root.classList.contains("wrap-on")) return;
  const band = wrap.querySelector(".wrap-band");
  let peel = 0, startX = 0, dragging = false, moved = false, done = false;

  const setPeel = (v) => { peel = v; band.style.setProperty("--peel", v.toFixed(3)); };

  function open() {
    if (done) return;
    done = true;
    band.classList.add("is-touched");
    band.classList.remove("is-dragging");
    wrap.classList.add("is-peeling");
    setPeel(1); // finish turning the band over like a page
    setTimeout(() => {
      wrap.classList.add("is-open"); // top half up, bottom half down
      scrollTo(0, 0); // open onto the very top of the page
      root.classList.remove("wrap-closed"); // the hero starts its entrance as the paper parts
    }, reduceMotion ? 0 : 650);
    setTimeout(() => {
      root.classList.remove("wrap-on");
      wrap.remove();
    }, reduceMotion ? 0 : 1900);
  }

  band.addEventListener("pointerdown", (e) => {
    if (done || e.button !== 0) return;
    dragging = true; moved = false; startX = e.clientX;
    band.setPointerCapture(e.pointerId);
    band.classList.add("is-touched", "is-dragging");
  });
  band.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    const dx = startX - e.clientX; // pulling to the left turns the page
    if (Math.abs(dx) > 4) { moved = true; wrap.classList.add("is-peeling"); }
    setPeel(Math.max(0, Math.min(1, dx / (band.offsetWidth * 1.6))));
  });
  const release = () => {
    if (!dragging) return;
    dragging = false;
    band.classList.remove("is-dragging");
    if (!moved || peel > 0.3) open(); // a click, or pulled far enough
    else { setPeel(0); wrap.classList.remove("is-peeling"); }
  };
  band.addEventListener("pointerup", release);
  band.addEventListener("pointercancel", release);
  band.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
  });
  band.focus({ preventScroll: true });
}

/* ---------- about: highlight the marked phrases as they scroll into view ---------- */
function initHighlighter() {
  const io = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e, i) => {
      io.unobserve(e.target);
      setTimeout(() => e.target.classList.add("is-on"), 250 + i * 450); // one stroke after another
    });
  }, { rootMargin: "0px 0px -28% 0px" });
  document.querySelectorAll("mark").forEach((m) => io.observe(m));
}

/* ---------- work: with no mouse to hover, folders open as they cross the middle of the screen ---------- */
function initFolders() {
  if (matchMedia("(hover: hover)").matches) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => e.target.classList.toggle("is-open", e.isIntersecting));
  }, { rootMargin: "-40% 0px -40% 0px" });
  document.querySelectorAll(".folder").forEach((f) => io.observe(f));
}

/* ---------- about: pixel portrait that scatters away from the cursor ---------- */
function initPixelPortrait() {
  const canvas = document.querySelector(".pixel-portrait");
  const P = window.PIXEL_PORTRAIT;
  if (!canvas || !P) return;
  const ctx = canvas.getContext("2d");
  const { cols, rows, palette, data } = P;
  const count = cols * rows;
  const hx = new Float32Array(count), hy = new Float32Array(count);
  const x = new Float32Array(count), y = new Float32Array(count);
  const vx = new Float32Array(count), vy = new Float32Array(count);
  const push = new Float32Array(count);
  const byColour = palette.map(() => []);
  for (let i = 0; i < count; i++) if (data[i] !== ".") byColour[+data[i]].push(i); // "." = empty

  let w = 0, h = 0, cell = 0, dpr = 1;
  let mx = -1e4, my = -1e4, running = false, entered = false;

  function resize() {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth;
    h = (w * rows) / cols;
    cell = w / cols;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    for (let i = 0; i < count; i++) {
      const cx = (i % cols) * cell, cy = Math.floor(i / cols) * cell;
      const was = hx[i];
      hx[i] = cx; hy[i] = cy;
      if (!was && !entered && !reduceMotion) {
        // start scattered; the portrait assembles when it scrolls into view
        x[i] = cx + (Math.random() - 0.5) * w * 1.4;
        y[i] = cy + (Math.random() - 0.5) * h * 1.4;
      } else if (!was) { x[i] = cx; y[i] = cy; }
    }
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    byColour.forEach((list, c) => {
      ctx.fillStyle = palette[c];
      for (const i of list) {
        const s = cell * (0.9 - push[i] * 0.45);
        ctx.fillRect(x[i] + (cell - s) / 2, y[i] + (cell - s) / 2, s, s);
      }
    });
  }

  function step() {
    const R = w * 0.17;
    const k = entered ? 0.14 : 0;
    let moving = false;
    for (let i = 0; i < count; i++) {
      let tx = hx[i], ty = hy[i], f = 0;
      const dx = hx[i] + cell / 2 - mx, dy = hy[i] + cell / 2 - my;
      const d = Math.hypot(dx, dy);
      if (d < R && d > 0.01) {
        f = 1 - d / R;
        const p = f * f * R * 0.6;
        tx += (dx / d) * p;
        ty += (dy / d) * p;
      }
      push[i] += (f - push[i]) * 0.2;
      vx[i] = (vx[i] + (tx - x[i]) * k) * 0.8;
      vy[i] = (vy[i] + (ty - y[i]) * k) * 0.8;
      x[i] += vx[i];
      y[i] += vy[i];
      if (Math.abs(vx[i]) + Math.abs(vy[i]) > 0.02 || Math.abs(tx - x[i]) + Math.abs(ty - y[i]) > 0.3) moving = true;
    }
    draw();
    if (moving || mx > -1e3) requestAnimationFrame(step);
    else running = false;
  }
  const kick = () => { if (!running) { running = true; requestAnimationFrame(step); } };

  canvas.addEventListener("pointermove", (e) => {
    if (reduceMotion) return;
    const r = canvas.getBoundingClientRect();
    mx = e.clientX - r.left; my = e.clientY - r.top;
    kick();
  });
  canvas.addEventListener("pointerdown", (e) => canvas.dispatchEvent(new PointerEvent("pointermove", e)));
  canvas.addEventListener("pointerleave", () => { mx = my = -1e4; kick(); });
  addEventListener("resize", () => { resize(); kick(); });

  resize();
  const io = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    io.disconnect();
    entered = true;
    kick();
  }, { threshold: 0.25 });
  io.observe(canvas);
}

/* ---------- contact form in a dialog ---------- */
function initContact() {
  const dialog = document.getElementById("contact-dialog");
  if (!dialog) return;
  const form = dialog.querySelector("form");
  const status = form.querySelector(".form-status");

  const open = () => {
    status.textContent = "";
    dialog.showModal();
    form.elements.name.focus();
  };
  document.querySelectorAll("[data-open-contact]").forEach((b) => b.addEventListener("click", open));
  dialog.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const fields = ["name", "email", "message"].map((n) => form.elements[n]);
    let firstBad = null;
    fields.forEach((f) => {
      const bad = !f.value.trim() || (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value));
      f.closest(".field").classList.toggle("is-invalid", bad);
      if (bad && !firstBad) firstBad = f;
    });
    if (firstBad) {
      status.textContent = "Please fill in all three fields (with a real email address).";
      firstBad.focus();
      return;
    }
    const button = form.querySelector("[type=submit]");
    button.disabled = true;
    status.textContent = "Sending…";
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await response.json();
      if (!response.ok || result.status !== "success") {
        status.textContent = result.message || "Your message couldn't be sent. Please try again.";
        return;
      }
      form.reset();
      status.textContent = "Thank you! Your message is on its way.";
    } catch (error) {
      console.error("Contact form submission failed:", error);
      status.textContent = "We couldn't send your message. Please try again or email baksetara@gmail.com.";
    } finally {
      button.disabled = false;
    }
  });
}
