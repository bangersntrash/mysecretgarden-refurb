
document.addEventListener("DOMContentLoaded", () => {

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // Product Search

  const searchForm = document.querySelector(".search");
  const searchInput = document.querySelector("#search");
  const products = document.querySelectorAll(".product");
  const searchStatus = document.querySelector("#search-status");

  if (searchForm) {
    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const query = searchInput.value.trim().toLowerCase();
      let visibleCount = 0;

      products.forEach((product) => {
        const searchableText =
          product.dataset.search ||
          product.textContent.toLowerCase();

        const matches = searchableText.includes(query);

        product.hidden = !matches;

        if (matches) {
          visibleCount++;
        }
      });

      searchStatus.textContent =
        `${visibleCount} products found.`;
    });
  }

  // Button Interaction

  const buttons = document.querySelectorAll(
    "button, .button"
  );

  buttons.forEach((button) => {

    // Add a subtle click feedback animation.
    button.addEventListener("click", () => {

      if (reducedMotion) return;

      button.animate(
        [
          { transform: "scale(1)" },
          { transform: "scale(0.97)" },
          { transform: "scale(1)" }
        ],
        {
          duration: 160,
          easing: "ease-out"
        }
      );
    });

  });

  // Section Entrance Anim

  const sections = document.querySelectorAll(
    "main > section"
  );

  if (
    !reducedMotion &&
    "IntersectionObserver" in window
  ) {

    const observer = new IntersectionObserver(
      (entries, observerInstance) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observerInstance.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.12
      }
    );

    sections.forEach((section) => {
      section.classList.add("animate-section");
      observer.observe(section);
    });

  } else {
    sections.forEach((section) => {
      section.classList.add("visible");
    });
  }

});
