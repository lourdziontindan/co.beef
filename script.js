const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

document.querySelectorAll("#navLinks a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const searchInput = document.getElementById("menuSearch");
const filterButtons = document.querySelectorAll(".filter");
const menuCards = document.querySelectorAll(".menu-card");
const noResults = document.getElementById("noResults");
let activeFilter = "all";

function filterMenu() {
  const searchTerm = searchInput.value.toLowerCase().trim();
  let visibleCount = 0;

  menuCards.forEach(card => {
    const matchesCategory = activeFilter === "all" || card.dataset.category === activeFilter;
    const matchesSearch = card.textContent.toLowerCase().includes(searchTerm) ||
      card.dataset.tags.toLowerCase().includes(searchTerm);
    const show = matchesCategory && matchesSearch;
    card.hidden = !show;
    if (show) visibleCount++;
  });

  noResults.hidden = visibleCount !== 0;
}

searchInput.addEventListener("input", filterMenu);
filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    filterMenu();
  });
});

document.getElementById("year").textContent = new Date().getFullYear();
