const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const bookingForm = document.querySelector("#booking-form");
const dateInput = document.querySelector("#visit-date");
const formMessage = document.querySelector("#form-message");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  primaryNav.classList.remove("is-open");
  document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open navigation" : "Close navigation");
  primaryNav.classList.toggle("is-open", !isExpanded);
  document.body.classList.toggle("menu-open", !isExpanded);
});

primaryNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.querySelectorAll("[data-service]").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector("#service-select").value = link.dataset.service;
  });
});

const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60_000)
  .toISOString()
  .slice(0, 10);
dateInput.min = localToday;

bookingForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;

  const name = bookingForm.elements.name.value.trim();
  const service = bookingForm.elements.service.value;
  const date = new Date(`${bookingForm.elements.date.value}T12:00:00`).toLocaleDateString(
    undefined,
    { year: "numeric", month: "long", day: "numeric" },
  );
  const time = bookingForm.elements.time.value;

  formMessage.textContent = `Thanks, ${name}. Your ${service} request for ${date} at ${time} is ready. This demo doesn't send or confirm appointments yet.`;
  bookingForm.reset();
  dateInput.min = localToday;
});

let activeReview = 0;
const reviewTrack = document.querySelector("#review-track");
const reviewCards = [...reviewTrack.children];
const reviewCount = document.querySelector("#review-count");

reviewCards.forEach((card, index) => {
  card.setAttribute("aria-hidden", String(index !== activeReview));
});

document.querySelectorAll(".review-arrow").forEach((button) => {
  button.addEventListener("click", () => {
    activeReview = (activeReview + Number(button.dataset.direction) + reviewCards.length) % reviewCards.length;
    reviewTrack.style.transform = `translateX(-${activeReview * 100}%)`;
    reviewCount.textContent = `${String(activeReview + 1).padStart(2, "0")} / ${String(reviewCards.length).padStart(2, "0")}`;
    reviewCards.forEach((card, index) => {
      card.setAttribute("aria-hidden", String(index !== activeReview));
    });
  });
});

document.querySelector("#current-year").textContent = String(new Date().getFullYear());

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 },
  );

  document.querySelectorAll(".service-card, .barber-card, .intro-image, .intro-stats").forEach((element) => {
    element.classList.add("reveal");
    observer.observe(element);
  });
  document.documentElement.classList.add("reveal-ready");
}
