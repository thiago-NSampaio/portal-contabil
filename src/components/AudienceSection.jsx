import React from 'react';
import PhotoCarousel from './PhotoCarousel.jsx';
import { ArrowRight, Briefcase01, Building07, Users03 } from '@untitledui/icons';
import { photos } from './photos.js';
import './PillarsSection.css';
import './AudienceSection.css';

const audiences = [
  {
    id: 'mei',
    shortcut: 'MEI',
    title: 'Autônomos e MEIs',
    description: 'Para quem precisa formalizar o trabalho, emitir notas fiscais e manter o CNPJ ativo (incluindo suporte a parceiros locais como Moto+ Benefícios).',
    image: photos.freelancer,
    icon: Briefcase01,
  },
  {
    id: 'empresas',
    shortcut: 'Empresas',
    title: 'Pequenas, Médias e Grandes Empresas',
    description: 'Para empresários que buscam crescer com gestão financeira organizada, suporte consultivo e redução legal de impostos.',
    image: photos.business,
    icon: Building07,
  },
  {
    id: 'terceiro-setor',
    shortcut: 'Terceiro Setor e mandatos',
    title: 'Terceiro Setor e Assessoria Política',
    description: 'Para associações, ONGs, institutos e mandatos que exigem transparência, conformidade e prestação de contas rigorosa.',
    image: photos.team,
    icon: Users03,
  },
];

export default function AudienceSection() {
  return (
    <section className="framed-panel audience" id="para-quem" aria-labelledby="audience-title">
      <div className="audience__inner portal-container">
        <h2 data-scroll-reveal="text" id="audience-title">Atendimento sob medida para o seu perfil.</h2>
        <PhotoCarousel
          className="audience__grid"
          label="Cards de perfis atendidos"
          slides={audiences}
          renderShortcuts={(activeIndex, scrollToSlide) => (
            <nav className="audience__shortcuts" aria-label="Perfis atendidos">
              {audiences.map(({ id, shortcut }, index) => (
                <a
                  key={id}
                  href={`#publico-${id}`}
                  data-active={index === activeIndex || undefined}
                  aria-current={index === activeIndex ? 'true' : undefined}
                  onClick={(event) => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                    event.preventDefault();
                    scrollToSlide(index);
                  }}
                >
                  {shortcut}
                </a>
              ))}
            </nav>
          )}
        >
          {(activeIndex) => audiences.map(({ id, title, description, image, icon: Icon }, index) => (
            <li data-scroll-reveal="card" className="audience__card pillars__card" id={`publico-${id}`} key={id} tabIndex={-1}
              data-active={index === activeIndex || undefined}>
              <div className="pillars__photo-frame">
                <img data-scroll-reveal="photo" className="pillars__photo" {...image} loading="lazy" />
              </div>
              <div className="pillars__card-copy">
                <ArrowRight className="card-direction" size={20} aria-hidden="true" />
                <span className="pillars__icon accent-icon">
                  <Icon width={24} height={24} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            </li>
          ))}
        </PhotoCarousel>
      </div>
    </section>
  );
}
