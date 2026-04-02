document.addEventListener("DOMContentLoaded", function () {
  // Mobile Menu
  const toggleButton = document.querySelector(".navbar__mobile-menu-toggle");
  const mobileMenu = document.querySelector(".navbar__mobile-menu-items");

  toggleButton.addEventListener("click", function () {
    mobileMenu.classList.toggle("active");
  });

  const modal = document.getElementById("videoModal");
  const videoButton = document.querySelector(".preview__video-button");
  const closeButton = document.querySelector(".modal__close-button");
  const videoPlayer = document.getElementById("videoPlayer");

  // Open modal
  videoButton.addEventListener("click", function () {
    modal.style.display = "block";
    videoPlayer.src =
      "https://www.youtube.com/embed/1l4w7uHdNaQ?si=Al1DBTdSL87uF8KB";
  });

  // Close modal button
  closeButton.addEventListener("click", function () {
    modal.style.display = "none";
    videoPlayer.src = "";
  });

  // Close on outside click
  window.addEventListener("click", function (event) {
    if (event.target == modal) {
      modal.style.display = "none";
      videoPlayer.src = "";
    }
  });

  // Navigation background on scroll
  window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 0) {
      navbar.classList.add("navbar--scroll");
    } else {
      navbar.classList.remove("navbar--scroll");
    }
  });
});
