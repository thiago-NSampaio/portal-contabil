import { useEffect } from 'react';

function observeScrollReveal(root) {
  if (!root || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver((entries) => {
    const groups = new Map();

    for (const { target, intersectionRatio } of entries) {
      if (intersectionRatio < 0.12) continue;
      observer.unobserve(target);

      if (target.dataset.scrollReveal !== "card") {
        target.dataset.revealState = "visible";
        continue;
      }

      const group = groups.get(target.parentElement) ?? [];
      group.push(target);
      groups.set(target.parentElement, group);
    }

    for (const cards of groups.values()) {
      cards.sort((first, second) =>
        first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
      );
      cards.forEach((card, index) => {
        card.style.setProperty("--reveal-delay", `${index * 75}ms`);
        card.dataset.revealState = "visible";
      });
    }
  }, { threshold: 0.12 });

  for (const target of root.querySelectorAll("[data-scroll-reveal]")) {
    if (target.getBoundingClientRect().top >= window.innerHeight) {
      target.dataset.revealState = "pending";
    }
    observer.observe(target);
  }

  return () => observer.disconnect();
}

export default function useScrollReveal(root) {
  useEffect(() => observeScrollReveal(root.current), [root]);
}
