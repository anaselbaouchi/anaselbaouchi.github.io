const filters = document.querySelector(".filters");
const projects = document.querySelectorAll(".project");

filters.hidden = false;
filters.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-filter]");
  if (!button) return;

  for (const filter of filters.querySelectorAll("button")) {
    filter.setAttribute("aria-pressed", String(filter === button));
  }

  for (const project of projects) {
    project.hidden = button.dataset.filter !== "all" && project.dataset.category !== button.dataset.filter;
  }
});
