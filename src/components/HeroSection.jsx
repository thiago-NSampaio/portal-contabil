import React, { useEffect, useRef } from 'react';
import { mountHeroRotation } from './heroRotation.js';
import { ArrowDown, FileCheck02, MessageCircle01, ShieldTick } from '@untitledui/icons';
import { whatsappUrl } from './contact.js';
import './HeroSection.css';

const imagePath = `${import.meta.env.BASE_URL}images/portal-contabil/`;

const photos = ['woman-laptop-smile.webp', 'business-woman.webp', 'small-business-team.webp'];

export default function HeroSection() {
  const hero = useRef(null);
  useEffect(() => mountHeroRotation(hero.current), []);

  return (
    <section ref={hero} className="framed-panel portal-hero" id="inicio" data-contact-surface="dark" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="portal-hero__layout portal-container">
        <div className="portal-hero__copy">
          <h1 id="hero-title">
            <span className="hero-highlight">Assessoria contábil em Manaus</span> para empresas, MEIs e entidades
          </h1>
          <p>
            Atendimento presencial em Manaus e digital em todo o Amazonas.
            Orientação para a transição do IBS e da CBS.
          </p>
          <div className="portal-hero__cta-row">
            <a className="button-cta" href={whatsappUrl}>
              <MessageCircle01 width={20} height={20} aria-hidden="true" />
              Falar pelo WhatsApp
            </a>
            <a className="portal-hero__secondary" href="#servicos">
              Conhecer serviços
              <ArrowDown width={18} height={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="portal-hero__visual">
          <div className="portal-hero__portrait" aria-hidden="true">
            {photos.map((photo, index) => (
              <img
                key={photo}
                className={index === 0 ? 'portal-hero__slide is-active' : 'portal-hero__slide'}
                src={`${imagePath}${photo}`}
                alt=""
                fetchPriority={index === 0 ? 'high' : 'low'}
                decoding="async"
              />
            ))}
          </div>
        </div>

        <ul className="portal-hero__trust" aria-label="Segurança fiscal">
          <li><ShieldTick width={18} height={18} aria-hidden="true" /> Segurança fiscal</li>
          <li><FileCheck02 width={18} height={18} aria-hidden="true" /> Certidões negativas</li>
        </ul>
      </div>
    </section>
  );
}
