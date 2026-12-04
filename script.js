
function createSlider({ selector, interval, prevBtn, nextBtn, onChange }) {
  const slides = [...document.querySelectorAll(selector)];
  if (!slides.length) return;

  let current = 0;
  let timer = null;

  function goTo(index) {
    slides[current].classList.remove("active");
    current = (index + slides.length) % slides.length;
    slides[current].classList.add("active");
    if (onChange) onChange(current, slides.length);
  }

  const next = () => goTo(current + 1);
  const prev = () => goTo(current - 1);

  function start() {
    if (!timer) timer = setInterval(next, interval);
  }

  function stop() {
    clearInterval(timer);
    timer = null;
  }

  const container = slides[0].parentElement;
  container.addEventListener("mouseenter", stop);
  container.addEventListener("mouseleave", start);

  document.querySelector(prevBtn)?.addEventListener("click", () => {
    stop();
    prev();
    start();
  });

  document.querySelector(nextBtn)?.addEventListener("click", () => {
    stop();
    next();
    start();
  });

  start();
}

// 1. Galereya slayderi
const galleryTitles = [
  "Dasturlash muhiti",
  "Kod yozish jarayoni",
  "Talabalik va loyihalar"
];
const galleryTitleEl = document.querySelector(".gallery-title");
const galleryCounterEl = document.querySelector(".gallery-counter");

createSlider({
  selector: ".gallery-image",
  interval: 2500,
  prevBtn: ".prev-gallery",
  nextBtn: ".next-gallery",
  onChange: (index, total) => {
    if (galleryCounterEl) galleryCounterEl.textContent = `${index + 1} / ${total}`;
    if (galleryTitleEl && galleryTitles[index]) galleryTitleEl.textContent = galleryTitles[index];
  }
});

// 2. Projectlar slayderi
const projectNames = [
  "Shaxsiy Portfolio veb-sayti",
  "Zamonaviy Web ilova interfeysi",
  "Analitik Admin Dashboard"
];

const counterEl = document.querySelector(".project-counter");
const titleEl = document.querySelector(".project-title");

createSlider({
  selector: ".project-image",
  interval: 3000,
  prevBtn: ".prev-project",
  nextBtn: ".next-project",
  onChange: (index, total) => {
    if (counterEl) {
      counterEl.textContent = `${String(index + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    }
    if (titleEl && projectNames[index]) {
      titleEl.textContent = projectNames[index];
    }
  }
});

// 3. Scroll bo'lganda yon menyuni avtomatik belgilash
const navLinks = document.querySelectorAll(".navigation a");
const sections = [...navLinks]
  .map(link => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

window.addEventListener("scroll", () => {
  const scrollPos = window.scrollY + 180;

  sections.forEach(section => {
    if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight) {
      navLinks.forEach(link => link.classList.remove("active"));
      document.querySelector(`.navigation a[href="#${section.id}"]`)?.classList.add("active");
    }
  });
});
