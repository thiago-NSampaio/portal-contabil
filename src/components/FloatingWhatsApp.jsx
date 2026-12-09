import React from 'react';
import { MessageCircle01 } from '@untitledui/icons';
import { whatsappUrl } from './contact.js';
import './FloatingWhatsApp.css';

export default function FloatingWhatsApp() {
  return (
    <a
      className="button-cta floating-whatsapp enter-soft"
      href={whatsappUrl}
      aria-label="Falar com o Portal Contábil pelo WhatsApp"
    >
      <MessageCircle01 width={24} height={24} aria-hidden="true" />
    </a>
  );
}
