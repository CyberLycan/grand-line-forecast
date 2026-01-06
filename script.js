// DOM Elements
const getLocationBtn = document.getElementById("getLocationBtn");
const loader = document.getElementById("loader");
const crewTray = document.getElementById("crewTray");
const crewGrid = document.getElementById("crew");
const cursor = document.querySelector(".custom-cursor");

// Show the crew tray after location is fetched
function showCrewTray() {
  getLocationBtn.style.display = "none";
  loader.classList.add("hidden");
  crewTray.classList.remove("hidden");
}

// Scroll to the crew grid section
function scrollToCrew() {
  const hash = window.location.hash;
  if (hash === "#crew") {
    setTimeout(() => {
      crewGrid.scrollIntoView({ behavior: "smooth" });
    }, 200); // Delay to allow reveal
  }
}

// On load: check if coords already exist
document.addEventListener("DOMContentLoaded", () => {
  const coords = localStorage.getItem("coords");

  if (coords) {
    showCrewTray();
    scrollToCrew();
  }
});

// Location button handler
getLocationBtn?.addEventListener("click", () => {
  getLocationBtn.style.display = "none";
  loader.classList.remove("hidden");

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const coords = {
        lat: position.coords.latitude,
        lon: position.coords.longitude,
      };
      localStorage.setItem("coords", JSON.stringify(coords));

      setTimeout(() => {
        showCrewTray();
        scrollToCrew();
      }, 2000);
    },
    (error) => {
      alert("Enable the damn location, dumbass!");
      getLocationBtn.style.display = "block";
      loader.classList.add("hidden");
    }
  );
});

// Cursor movement tracking
document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
});

// Grow cursor on hover targets (button, icon cards)
const hoverTargets = document.querySelectorAll("button, a, .icon-card");
hoverTargets.forEach((el) => {
  el.addEventListener("mouseenter", () => {
    cursor.style.transform = "translate(-50%, -50%) scale(1.5)";
  });
  el.addEventListener("mouseleave", () => {
    cursor.style.transform = "translate(-50%, -50%) scale(1)";
  });
});
