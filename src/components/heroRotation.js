export function mountHeroRotation(hero) {
  const slides = Array.from(hero.querySelectorAll(".portal-hero__slide"));
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let index = 0;
  let timer;

  function sync() {
    clearInterval(timer);
    if (motion.matches || document.hidden) return;

    timer = setInterval(() => {
      slides[index].classList.remove("is-active");
      index = (index + 1) % slides.length;
      slides[index].classList.add("is-active");
    }, 3500);
  }

  motion.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  sync();
  return () => {
    clearInterval(timer);
    motion.removeEventListener("change", sync);
    document.removeEventListener("visibilitychange", sync);
  };
}
