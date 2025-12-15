
  window.addEventListener("scroll", () => {
    const text = document.querySelector(".text-slide");

    if (text.getBoundingClientRect().top < window.innerHeight - 100) {
      text.classList.add("show");
    }
  });

