import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle01 } from '@untitledui/icons';
import { whatsappUrl } from './contact.js';
import './FloatingWhatsApp.css';

export default function FloatingWhatsApp() {
  const button = useRef(null);
  const [overDarkSurface, setOverDarkSurface] = useState(false);

  useEffect(() => {
    const surfaces = document.querySelectorAll('[data-contact-surface="dark"]');
    let frame = 0;

    function updateSurface() {
      frame = 0;
      const { left, top, width, height } = button.current.getBoundingClientRect();
      if (!width || !height) return;
      const x = left + width / 2;
      const y = top + height / 2;

      setOverDarkSurface(Array.from(surfaces).some((surface) => {
        const bounds = surface.getBoundingClientRect();
        return x >= bounds.left && x < bounds.right && y >= bounds.top && y < bounds.bottom;
      }));
    }

    function scheduleUpdate() {
      if (!frame) frame = requestAnimationFrame(updateSurface);
    }

    updateSurface();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(document.body);

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      resizeObserver.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <a
      ref={button}
      className="button-cta floating-whatsapp enter-soft"
      data-contact-surface={overDarkSurface ? 'dark' : undefined}
      href={whatsappUrl}
      aria-label="Falar com o Portal Contábil pelo WhatsApp"
    >
      <MessageCircle01 width={24} height={24} aria-hidden="true" />
    </a>
  );
}
