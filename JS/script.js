const body = document.body;
const btnContact = document.getElementById("btn-contact");
const overlay = document.getElementById("overlay-layer");
const sosmedList = document.getElementById("sosmed-list");

let isSidebarOpen = false;

function toggleSidebar() {
  isSidebarOpen = !isSidebarOpen;

  if (isSidebarOpen) {
    body.classList.add("sidebar-open");
  } else {
    body.classList.remove("sidebar-open");
    sosmedList.classList.add("hidden");
    sosmedList.classList.remove("fade-in");
  }
}

function toggleSosmed() {
  if (sosmedList.classList.contains("hidden")) {
    sosmedList.classList.remove("hidden");
    sosmedList.classList.add("fade-in");
  } else {
    sosmedList.classList.add("hidden");
    sosmedList.classList.remove("fade-in");
  }
}

btnContact.addEventListener("click", (e) => {
  e.stopPropagation();
  toggleSidebar();
});

overlay.addEventListener("click", () => {
  if (isSidebarOpen) toggleSidebar();
});

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      if (isSidebarOpen) toggleSidebar();
      target.scrollIntoView({
        behavior: "smooth",
      });
    }
  });
});
