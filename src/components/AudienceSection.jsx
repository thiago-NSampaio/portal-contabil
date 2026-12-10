import React from 'react';
import PhotoCarousel from './PhotoCarousel.jsx';
import { Briefcase01, Building07, Users03 } from '@untitledui/icons';
import './PillarsSection.css';
import './AudienceSection.css';

const imagePath = `${import.meta.env.BASE_URL}images/portal-contabil/`;

const audiences = [
  {
    id: 'mei',
    shortcut: 'MEI',
    title: 'Autônomos e MEIs',
    description: 'Para quem precisa formalizar o trabalho, emitir notas fiscais e manter o CNPJ ativo (incluindo suporte a parceiros locais como Moto+ Benefícios).',
    image: 'profissional-autonoma.webp',
    icon: Briefcase01,
  },
  {
    id: 'empresas',
    shortcut: 'Empresas',
    title: 'Pequenas, Médias e Grandes Empresas',
    description: 'Para empresários que buscam crescer com gestão financeira organizada, suporte consultivo e redução legal de impostos.',
    image: 'business-woman.webp',
    icon: Building07,
  },
  {
    id: 'terceiro-setor',
    shortcut: 'Terceiro Setor e mandatos',
    title: 'Terceiro Setor e Assessoria Política',
    description: 'Para associações, ONGs, institutos e mandatos que exigem transparência, conformidade e prestação de contas rigorosa.',
    image: 'small-business-team.webp',
    icon: Users03,
  },
];

export default function AudienceSection() {
  return (
    <section className="framed-panel audience" id="para-quem" aria-labelledby="audience-title">
      <div className="audience__inner portal-container">
        <h2 id="audience-title">Atendimento sob medida para o seu perfil.</h2>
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
                  onClick={(event) => {
                    if (!matchMedia('(max-width: 820px)').matches ||
                        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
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
          {audiences.map(({ id, title, description, image, icon: Icon }) => (
            <li className="audience__card pillars__card" id={`publico-${id}`} key={id} tabIndex={-1}>
              <img className="pillars__photo" src={`${imagePath}${image}`} alt="" loading="lazy" />
              <div className="pillars__card-copy">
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
