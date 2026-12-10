export function revealFooterPhoto(figure) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    figure.classList.add("is-revealed");
    observer.disconnect();
  }, { threshold: 0.25 });

  figure.classList.add("has-photo-reveal");
  observer.observe(figure);
  return () => observer.disconnect();
}
