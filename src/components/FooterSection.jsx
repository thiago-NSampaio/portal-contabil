import React from 'react';
import PortalLogo from './PortalLogo.jsx';
import BriefingDialog from './BriefingDialog.jsx';
import { Camera01, MessageCircle01 } from '@untitledui/icons';
import { whatsappNumber, whatsappUrl } from './contact.js';
import './FooterSection.css';

const teamPhoto = `${import.meta.env.BASE_URL}images/portal-contabil/friendly-account.webp`;

export default function FooterSection() {
  return (
    <footer className="framed-panel portal-footer" data-contact-surface="dark">
      <section className="portal-footer__section" id="contato" aria-labelledby="footer-cta-title" tabIndex={-1}>
        <div className="portal-footer__inner portal-container portal-footer__content">
          <div className="portal-footer__cta">
            <h2 data-scroll-reveal="text" id="footer-cta-title">
              Pronto para colocar a contabilidade da <span>sua empresa em dia?</span>
            </h2>
            <p data-scroll-reveal="text">Tire suas dúvidas diretamente com nossa equipe em Manaus e descubra o melhor caminho para o seu negócio crescer com segurança.</p>
            <div className="portal-footer__actions">
              <a className="button-cta portal-footer__button" href={whatsappUrl}>
                <MessageCircle01 width={20} height={20} aria-hidden="true" />
                <span>Conversar no WhatsApp</span>
              </a>
              <BriefingDialog />
            </div>
          </div>
          <figure className="portal-footer__visual">
            <div className="portal-footer__portrait">
              <img
                className="portal-footer__photo"
                data-scroll-reveal="photo"
                src={teamPhoto}
                alt="Profissional sorrindo e acenando com um notebook na mão"
                width="1400"
                height="933"
                loading="lazy"
              />
            </div>
            <figcaption className="portal-footer__badge">
              <strong>Equipe pronta em Manaus</strong>
              <span>• Atendimento rápido no WhatsApp</span>
            </figcaption>
          </figure>
        </div>
      </section>

      <div className="portal-footer__inner portal-container portal-footer__base">
        <div className="portal-footer__top">
          <a className="portal-header__brand" href="#inicio" aria-label="Portal Contábil">
            <PortalLogo />
            Portal Contábil
          </a>
          <div className="portal-footer__social">
            <a href="https://www.instagram.com/portalcontabil_e_p/" aria-label="Instagram: @portalcontabil_e_p">
              <Camera01 width={20} height={20} aria-hidden="true" />
            </a>
            <a href={whatsappUrl} aria-label={`WhatsApp: ${whatsappNumber}`}>
              <MessageCircle01 width={20} height={20} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="portal-footer__bottom">
          <p>© 2026 Portal Contábil — Assessoria Política e Empresarial.</p>
          <nav aria-label="Navegação do rodapé">
            <a href="#inicio">Início</a>
            <a href="#servicos">Soluções</a>
            <a href="#seguranca-fiscal">Segurança fiscal</a>
            <a href="#checklist-fiscal">Checklist fiscal</a>
            <a href="#duvidas">Dúvidas</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
