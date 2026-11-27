// Expand/collapse cards
const cards = document.querySelectorAll(".card");
const toggleAll = document.querySelector(".toggle-all");

function setOpen(card, open) {
  const head = card.querySelector(".card-head");
  const body = card.querySelector(".card-body");
  card.classList.toggle("open", open);
  head.setAttribute("aria-expanded", String(open));
  body.hidden = !open;
}

function syncToggleAll() {
  const allOpen = [...cards].every((c) => c.classList.contains("open"));
  toggleAll.setAttribute("aria-pressed", String(allOpen));
  toggleAll.textContent = allOpen ? "Collapse all" : "Expand all";
}

cards.forEach((card) => {
  card.querySelector(".card-head").addEventListener("click", () => {
    const willOpen = !card.classList.contains("open");
    setOpen(card, willOpen);
    if (willOpen) card.scrollIntoView({ behavior: "smooth", block: "nearest" });
    syncToggleAll();
  });
});

toggleAll.addEventListener("click", () => {
  const allOpen = [...cards].every((c) => c.classList.contains("open"));
  cards.forEach((card) => setOpen(card, !allOpen));
  syncToggleAll();
});

// Open a card directly from a link like index.html#capital
if (location.hash) {
  const target = document.querySelector(location.hash);
  if (target && target.classList.contains("card")) setOpen(target, true);
  syncToggleAll();
}
