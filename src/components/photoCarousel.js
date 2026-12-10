export function getSlideOffset(track, index) {
  const first = track.children[0].getBoundingClientRect();
  return track.children[index].getBoundingClientRect().left - first.left;
}

export function getActiveSlide(track) {
  const slideWidth = getSlideOffset(track, 1);
  if (slideWidth <= 0) return 0;
  return Math.max(0, Math.min(track.children.length - 1, Math.round(track.scrollLeft / slideWidth)));
}
