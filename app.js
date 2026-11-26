const menuToggle = document.querySelector("#menuToggle");
const mainNav = document.querySelector("#mainNav");

menuToggle?.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav?.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

const filterButtons = [...document.querySelectorAll("#newsFilters [data-filter]")];
const signalItems = [...document.querySelectorAll(".signal-item")];
const searchInput = document.querySelector("#newsSearch");
const emptyState = document.querySelector("#emptyState");
let activeFilter = "all";

function updateSignals() {
  const query = (searchInput?.value || "").trim().toLowerCase();
  let visible = 0;

  signalItems.forEach(item => {
    const categoryMatches = activeFilter === "all" || item.dataset.category === activeFilter;
    const searchMatches = !query || `${item.dataset.search} ${item.innerText}`.toLowerCase().includes(query);
    const show = categoryMatches && searchMatches;
    item.hidden = !show;
    if (show) visible++;
  });

  if (emptyState) emptyState.hidden = visible !== 0;
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach(item => item.classList.toggle("active", item === button));
    updateSignals();
  });
});

searchInput?.addEventListener("input", updateSignals);
