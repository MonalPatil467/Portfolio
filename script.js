// smooth scroll
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
      behavior: "smooth"
    });
  }
  
  // scroll animation
  const elements = document.querySelectorAll(".fade");
  
  function reveal() {
    elements.forEach(el => {
      const top = el.getBoundingClientRect().top;
      const trigger = window.innerHeight - 100;
  
      if (top < trigger) {
        el.classList.add("show");
      }
    });
  }
  
  window.addEventListener("scroll", reveal);
  reveal();