import React, { useRef, useState } from 'react';
import { getActiveSlide, getSlideOffset } from './photoCarousel.js';
import './PhotoCarousel.css';

export default function PhotoCarousel({ className, label, slides, renderShortcuts, children }) {
  const track = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  function scrollToSlide(index) {
    const carousel = track.current;
    if (carousel.scrollWidth <= carousel.clientWidth) {
      setActiveIndex(index);
      return;
    }
    carousel.scrollTo({ left: getSlideOffset(carousel, index) });
  }

  return (
    <>
      {renderShortcuts?.(activeIndex, scrollToSlide)}
      <ul
        className={className + ' photo-carousel'}
        ref={track}
        onScroll={(event) => setActiveIndex(getActiveSlide(event.currentTarget))}
      >
        {typeof children === 'function' ? children(activeIndex) : children}
      </ul>
      <div className="photo-carousel__dots" role="group" aria-label={label}>
        {slides.map(({ title }, index) => (
          <button
            key={title}
            type="button"
            aria-label={`Mostrar card ${index + 1} de ${slides.length} · ${title}`}
            aria-current={index === activeIndex ? 'true' : undefined}
            onClick={() => scrollToSlide(index)}
          />
        ))}
      </div>
    </>
  );
}
