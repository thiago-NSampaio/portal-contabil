import React from 'react';
import { MessageCircle01 } from '@untitledui/icons';
import { whatsappNumber, whatsappUrl } from './contact.js';
import './FooterSection.css';

const teamPhoto = `${import.meta.env.BASE_URL}images/portal-contabil/friendly-account.jpg`;

export default function FooterSection() {
  return (
    <footer className="framed-panel portal-footer" data-contact-surface="dark">
      <div className="portal-footer__inner">
        <div className="portal-footer__content">
          <div className="portal-footer__cta">
            <h2>Pronto para colocar a contabilidade da sua empresa em dia?</h2>
            <p>Tire suas dúvidas diretamente com nossa equipe em Manaus e descubra o melhor caminho para o seu negócio crescer com segurança.</p>
            <a className="button-cta portal-footer__button" href={whatsappUrl}>
              <MessageCircle01 width={20} height={20} aria-hidden="true" />
              <span>Falar agora pelo WhatsApp — {whatsappNumber}</span>
            </a>
          </div>
          <figure className="portal-footer__visual">
            <img
              className="portal-footer__photo"
              src={teamPhoto}
              alt="Profissional sorrindo e acenando com um notebook na mão"
              width="1920"
              height="1280"
              loading="lazy"
            />
            <figcaption className="portal-footer__badge">
              <strong>Equipe pronta em Manaus</strong>{' '}
              <span>• Atendimento rápido no WhatsApp</span>
            </figcaption>
          </figure>
        </div>
        <div className="portal-footer__details">
          <div>
            <strong>Portal Contábil</strong>
            <p>Assessoria Política e Empresarial</p>
          </div>
          <address>
            <span className="portal-footer__location">Manaus, AM</span>
            <a href="https://www.instagram.com/portalcontabil_e_p/" aria-label="Instagram: @portalcontabil_e_p">@portalcontabil_e_p</a>
            <a href={whatsappUrl} aria-label={`WhatsApp: ${whatsappNumber}`}>{whatsappNumber}</a>
          </address>
        </div>
      </div>
    </footer>
  );
}
