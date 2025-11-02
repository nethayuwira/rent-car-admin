document.addEventListener("DOMContentLoaded", function () {
  const wrapper = document.getElementById("wrapper");
  const toggleButton = document.getElementById("sidebarToggle");
  if (toggleButton) {
    toggleButton.addEventListener("click", function () {
      wrapper.classList.toggle("toggled");
    });
  }
});

