import React from 'react';
import { ArrowDown, FileCheck02, MessageCircle01, ShieldTick } from '@untitledui/icons';
import { whatsappUrl } from './contact.js';
import './HeroSection.css';

const imagePath = `${import.meta.env.BASE_URL}images/portal-contabil/`;

export default function HeroSection() {
  return (
    <section className="framed-panel portal-hero" id="inicio" aria-labelledby="hero-title" tabIndex={-1}>
      <div className="portal-hero__layout">
        <div className="portal-hero__copy enter-soft">
          <h1 id="hero-title">
            Menos burocracia, mais tempo para o seu <span className="hero-highlight">negócio crescer</span>.
          </h1>
          <p>
            Assessoria contábil, fiscal e trabalhista completa. Do MEI às empresas de grande
            porte e Terceiro Setor, 100% preparado para a Reforma Tributária (IBS/CBS).
          </p>
          <div className="portal-hero__cta-row">
            <a className="button-cta" href={whatsappUrl}>
              <MessageCircle01 width={20} height={20} aria-hidden="true" />
              Falar com um especialista
            </a>
            <a className="portal-hero__secondary" href="#servicos">
              Conhecer serviços
              <ArrowDown width={18} height={18} aria-hidden="true" />
            </a>
          </div>
          <ul className="portal-hero__trust" aria-label="Segurança fiscal">
            <li><ShieldTick className="accent-icon" width={18} height={18} aria-hidden="true" /> Segurança fiscal</li>
            <li><FileCheck02 className="accent-icon" width={18} height={18} aria-hidden="true" /> Certidões negativas</li>
          </ul>
        </div>

        <div className="portal-hero__visual">
          <div className="portal-hero__portrait">
            <img
              src={`${imagePath}woman-laptop-smile.jpg`}
              alt="Mulher sorrindo diante de um notebook"
              width="1920"
              height="2797"
              fetchPriority="high"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
