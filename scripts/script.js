const STORAGE_KEY = "mateusz-portfolio-lang";
const copy = window.PortfolioTranslations;
const root = document.documentElement;
const toast = document.getElementById("toast");
const lightbox = document.getElementById("lightbox");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");

root.classList.add("js");

// ---------- Language ----------
const langButtons = document.querySelectorAll("[data-lang]");

// Storage can throw (private mode, blocked site data); the page must survive that.
function initialLang() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (copy[stored]) return stored;
  } catch {}
  return (navigator.language || "pl").toLowerCase().startsWith("pl") ? "pl" : "en";
}

function applyLanguage(lang) {
  root.lang = lang;
  const text = copy[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = text[el.dataset.i18n]));
  ["aria-label", "alt", "content"].forEach((attr) => {
    document.querySelectorAll(`[data-i18n-${attr}]`).forEach((el) => {
      el.setAttribute(attr, text[el.getAttribute(`data-i18n-${attr}`)]);
    });
  });
  langButtons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.lang === lang)));
}

langButtons.forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(button.dataset.lang);
    try {
      localStorage.setItem(STORAGE_KEY, button.dataset.lang);
    } catch {}
  });
});

applyLanguage(initialLang());

// ---------- Screenshot viewers ----------
document.querySelectorAll("[data-viewer]").forEach((viewer) => {
  const frame = viewer.querySelector(".viewer-frame");
  const images = frame.querySelectorAll("img");
  const buttons = viewer.querySelectorAll("button");

  buttons.forEach((button, index) => {
    button.addEventListener("click", () => {
      buttons.forEach((other, i) => other.setAttribute("aria-pressed", String(i === index)));
      images.forEach((image, i) => image.classList.toggle("is-active", i === index));
      frame.href = button.dataset.href;
    });
  });
});

// ---------- Lightbox ----------
const lightboxImage = lightbox.querySelector("img");

document.querySelectorAll(".viewer-zoom").forEach((link) => {
  link.addEventListener("click", (event) => {
    // Modified clicks keep their meaning: the link opens the image file.
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    const image = link.querySelector("img.is-active");
    lightboxImage.width = Number(image.getAttribute("width"));
    lightboxImage.height = Number(image.getAttribute("height"));
    lightboxImage.src = link.href;
    lightboxImage.toggleAttribute("data-wide", lightboxImage.width > lightboxImage.height);
    // The caption names the picture, so its alt stays empty.
    document.getElementById("lightbox-caption").textContent = image.alt;
    lightbox.showModal();
  });
});

lightbox.addEventListener("click", (event) => {
  if (event.target !== lightboxImage) lightbox.close();
});
lightbox.addEventListener("close", () => lightboxImage.removeAttribute("src"));

// ---------- Magnetic buttons (mouse only) ----------
const MAGNET = { pullX: 0.1, pullY: 0.26, stiffness: 230, damping: 17 };

document.querySelectorAll(".button-magnetic").forEach((button) => {
  const label = button.firstElementChild;
  const light = document.createElement("span");
  light.className = "magnet-light";
  light.setAttribute("aria-hidden", "true");
  light.innerHTML = '<span class="magnet-glow"></span><span class="magnet-dot"></span>';
  button.append(light);
  const [glow, dot] = light.children;

  const position = { x: 0, y: 0 };
  const velocity = { x: 0, y: 0 };
  let target = { x: 0, y: 0 };
  let pointer = { x: 0, y: 0 };
  let frameId = 0;
  let lastTime = 0;

  // The button moves under the pointer, so its own shift is subtracted: the dot
  // stays exactly on the spot a click would hit.
  function placeLight() {
    const spot = `${pointer.x - position.x}px ${pointer.y - position.y}px`;
    dot.style.translate = spot;
    glow.style.translate = spot;
  }

  function step(time) {
    // A capped step keeps the spring stable after a dropped frame or a hidden tab.
    const dt = Math.min((time - lastTime) / 1000, 1 / 30);
    lastTime = time;
    let moving = false;
    for (const axis of ["x", "y"]) {
      const distance = target[axis] - position[axis];
      velocity[axis] += (distance * MAGNET.stiffness - velocity[axis] * MAGNET.damping) * dt;
      position[axis] += velocity[axis] * dt;
      if (Math.abs(distance) > 0.05 || Math.abs(velocity[axis]) > 0.5) moving = true;
    }
    if (!moving) Object.assign(position, target);
    // `translate` is separate from `transform`, so the :active press scale still works.
    button.style.translate = `${position.x}px ${position.y}px`;
    label.style.translate = `${position.x * 0.4}px ${position.y * 0.4}px`;
    if (button.classList.contains("is-tracking")) placeLight();
    frameId = moving ? requestAnimationFrame(step) : 0;
  }

  function pullTo(x, y) {
    target = { x, y };
    if (frameId) return;
    lastTime = performance.now();
    frameId = requestAnimationFrame(step);
  }

  function release() {
    button.classList.remove("is-tracking");
    pullTo(0, 0);
  }

  function follow(event) {
    if (event.pointerType !== "mouse" || !finePointer.matches || reducedMotion.matches) return;
    const rect = button.getBoundingClientRect();
    // Pointer position relative to where the button rests.
    pointer = {
      x: event.clientX - rect.left + position.x,
      y: event.clientY - rect.top + position.y,
    };
    placeLight();
    button.classList.add("is-tracking");
    pullTo((pointer.x - rect.width / 2) * MAGNET.pullX, (pointer.y - rect.height / 2) * MAGNET.pullY);
  }

  button.addEventListener("pointerenter", follow);
  button.addEventListener("pointermove", follow);
  button.addEventListener("pointerleave", release);
  button.addEventListener("pointercancel", release);
  // Scrolling moves the page under a still cursor, so no pointer event releases the button.
  window.addEventListener("scroll", () => { if (button.classList.contains("is-tracking")) release(); }, { passive: true });
});

// ---------- Navigation: current section, ?project= links ----------
const navLinks = document.querySelectorAll(".site-nav a");
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      const link = document.querySelector(`.site-nav a[href="#${target.id}"]`);
      if (isIntersecting) {
        navLinks.forEach((other) => other.removeAttribute("aria-current"));
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  },
  { rootMargin: "-45% 0px -54% 0px" }
);
navLinks.forEach((link) => spy.observe(document.querySelector(link.hash)));

// Short names used by the previous version of the page; old shared links keep working.
const PROJECT_ALIASES = { "calc-pwa": "smart-kalkulator-pwa", "excel-workbench-pwa": "sheet-workbench-pwa" };
const requested = new URLSearchParams(location.search).get("project");
const requestedCase = [...document.querySelectorAll(".case")].find(
  (item) => item.id === (PROJECT_ALIASES[requested] || requested)
);
if (requestedCase) {
  // After fonts load, otherwise the late text reflow would shift the landing point.
  document.fonts.ready.then(() => {
    requestedCase.scrollIntoView();
    requestedCase.classList.add("is-target");
  });
}

// ---------- Reveal on scroll ----------
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(({ target, isIntersecting, boundingClientRect }) => {
      if (!isIntersecting && boundingClientRect.top > 0) return;
      target.classList.add("reveal-ready");
      target.classList.remove("reveal");
      revealObserver.unobserve(target);
    });
  },
  { rootMargin: "0px 0px -8% 0px" }
);
document.querySelectorAll(".section > h2, .case, .pillars, .earlier-list, .contact-row").forEach((block) => {
  if (block.getBoundingClientRect().top < innerHeight) return;
  block.classList.add("reveal");
  revealObserver.observe(block);
});

// ---------- Copy e-mail ----------
let toastTimer;
document.getElementById("copy-email").addEventListener("click", async ({ currentTarget }) => {
  let message = "copyEmailDone";
  try {
    await navigator.clipboard.writeText(currentTarget.dataset.email);
  } catch {
    message = "copyEmailFailed";
  }
  toast.textContent = copy[root.lang][message];
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
});
