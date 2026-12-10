import React from 'react';
import PhotoCarousel from './PhotoCarousel.jsx';
import { Calculator, FileCheck02, Users03 } from '@untitledui/icons';
import './PillarsSection.css';

const imagePath = `${import.meta.env.BASE_URL}images/portal-contabil/`;

const pillars = [
  {
    title: 'Segurança Fiscal & Certidões',
    description: 'Mantenha certidões negativas em dia para participar de licitações, fechar contratos e conseguir financiamentos.',
    image: 'business-woman.jpeg',
    icon: FileCheck02,
  },
  {
    id: 'reforma-tributaria',
    title: 'Economia Legal & Reforma Tributária',
    description: 'Escolha o regime ideal (Simples Nacional, MEI, ME ou EPP) e prepare sua empresa para a transição do IBS e CBS.',
    image: 'frendly-accountant.jpeg',
    icon: Calculator,
  },
  {
    title: 'Tranquilidade no RH',
    description: 'Folha de pagamento, pró-labore, 13º salário e encargos trabalhistas calculados sem erros ou atrasos.',
    image: 'small-business-team.jpeg',
    icon: Users03,
  },
];

export default function PillarsSection() {
  return (
    <section className="framed-panel pillars" id="seguranca-fiscal" aria-labelledby="pillars-title" tabIndex={-1}>
      <div className="pillars__inner portal-container">
        <header className="pillars__header">
          <span className="pillars__badge">ASSESSORIA CONTÁBIL EM MANAUS</span>
          <h2 id="pillars-title">Deixe a complexidade tributária com quem entende do assunto.</h2>
          <p>
            Gerenciar um negócio já exige toda a sua energia. Evite multas, bloqueios fiscais e
            impostos pagos a mais com um acompanhamento próximo.
          </p>
        </header>

        <div className="pillars__collage">
          <span className="pillars__stencil text-stencil" aria-hidden="true">SEGURANÇA FISCAL</span>
          <PhotoCarousel className="pillars__cards" label="Cards de segurança fiscal" slides={pillars}>
            {pillars.map(({ id, title, description, image, icon: Icon }) => (
              <li id={id} key={title} className="pillars__card">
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
      </div>
    </section>
  );
}
