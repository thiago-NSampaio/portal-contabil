import React, { useState } from 'react';
import { CheckSquare, MessageCircle01, Square } from '@untitledui/icons';
import { whatsappUrl } from './contact.js';
import './ChecklistSection.css';

const checks = [
  { id: 'cnpj', text: 'CNPJ ativo e sem pendências na Receita Federal, SEFAZ-AM e Prefeitura de Manaus.' },
  { id: 'enquadramento', text: 'Enquadramento tributário revisado para não pagar impostos indevidos.' },
  { id: 'obrigacoes', text: 'Obrigações acessórias, DASN/DEFIS e Imposto de Renda entregues no prazo.' },
  { id: 'folha', text: 'Folha de pagamento e pró-labore regularizados para comprovação de renda.' },
];

export default function ChecklistSection() {
  const [checkedItems, setCheckedItems] = useState({});
  const checkedCount = checks.filter(({ id }) => checkedItems[id]).length;

  return (
    <section className="framed-panel fiscal-checklist" id="checklist-fiscal" data-contact-surface="dark" aria-labelledby="checklist-title" tabIndex={-1}>
      <div className="fiscal-checklist__inner portal-container">
        <div className="fiscal-checklist__intro">
          <h2 data-scroll-reveal="text" id="checklist-title">Veja o que está em dia na sua empresa</h2>
        </div>
        <div className="fiscal-checklist__body">
          <div className="fiscal-checklist__summary">
            <p id="checklist-instructions">Marque os itens que estão em dia.</p>
            <output>{checkedCount} de {checks.length} marcados</output>
            <div
              className="fiscal-checklist__progress"
              role="progressbar"
              aria-label="Progresso do checklist fiscal"
              aria-valuemin={0}
              aria-valuemax={checks.length}
              aria-valuenow={checkedCount}
              style={{ '--checklist-progress': checkedCount / checks.length }}
            >
              <span />
            </div>
          </div>
          <ul className="fiscal-checklist__items" aria-describedby="checklist-instructions">
            {checks.map(({ id, text }) => {
              const checked = Boolean(checkedItems[id]);
              const StatusIcon = checked ? CheckSquare : Square;

              return (
                <li data-scroll-reveal="item" key={id}>
                  <label className="fiscal-checklist__item">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(event) => {
                        const { checked } = event.currentTarget;
                        setCheckedItems((current) => ({ ...current, [id]: checked }));
                      }}
                    />
                    <StatusIcon width={24} height={24} aria-hidden="true" />
                    <span>{text}</span>
                  </label>
                </li>
              );
            })}
          </ul>
          <a className="button-cta fiscal-checklist__cta" href={whatsappUrl}>
            <MessageCircle01 width={20} height={20} aria-hidden="true" />
            Solicitar análise
          </a>
        </div>
      </div>
    </section>
  );
}
