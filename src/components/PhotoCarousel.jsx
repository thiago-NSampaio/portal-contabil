import React, { useRef, useState } from 'react';
import { getActiveSlide, getSlideOffset } from './photoCarousel.js';
import './PhotoCarousel.css';

export default function PhotoCarousel({ className, label, slides, children }) {
  const track = useRef(null);
  const [activeSlide, setActiveSlide] = useState(0);

  return (
    <>
      <ul
        className={className + ' photo-carousel'}
        ref={track}
        onScroll={(event) => setActiveSlide(getActiveSlide(event.currentTarget))}
      >
        {children}
      </ul>
      <div className="photo-carousel__dots" role="group" aria-label={label}>
        {slides.map(({ title }, index) => (
          <button
            key={title}
            type="button"
            aria-label={`Mostrar card ${index + 1} de ${slides.length} · ${title}`}
            aria-current={index === activeSlide ? 'true' : undefined}
            onClick={() => track.current.scrollTo({ left: getSlideOffset(track.current, index) })}
          />
        ))}
      </div>
    </>
  );
}
