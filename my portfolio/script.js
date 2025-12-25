document.addEventListener("DOMContentLoaded", () => {
  // Scroll animations for sections
  const sections = document.querySelectorAll(".section");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add("show");
      }
    });
  }, { threshold: 0.2 });

  sections.forEach(section => observer.observe(section));

  // Contact form
  const form = document.getElementById("contactForm");
  if(form){
    form.addEventListener("submit", e=>{
      e.preventDefault();
      alert("Message sent successfully!");
      form.reset();
    });
  }
});
