 function addToCart() {
  window.location.href = "robe.html";
}
function animateAndGo(page) {
  const btn = event.target;

  // animation clic
  btn.style.transform = "scale(0.9)";
  btn.style.opacity = "0.7";

  setTimeout(() => {
    btn.style.transform = "scale(1)";
    btn.style.opacity = "1";
    window.location.href = page;
  }, 200);
}
document.querySelectorAll(".explorer-btn").forEach(btn => {

  btn.addEventListener("mouseenter", () => {
    btn.style.transform = "scale(1.08)";
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.transform = "scale(1)";
  });

});
function changeSlide(button, direction) {
  const slider = button.parentElement;
  const slides = slider.querySelectorAll(".slide");
  let index = [...slides].findIndex(slide => slide.classList.contains("active"));

  slides[index].classList.remove("active");
  index = (index + direction + slides.length) % slides.length;
  slides[index].classList.add("active");
}

