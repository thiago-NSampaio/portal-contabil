import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, ChevronDown, MessageCircle01, XClose } from '@untitledui/icons';
import { whatsappUrl } from './contact.js';
import './BriefingDialog.css';

const titles = ['Seus dados de contato', 'Seu atendimento', 'Confira sua solicitação'];
const services = [
  'Abertura, alteração ou baixa de empresa',
  'Gestão contábil e fiscal',
  'Departamento pessoal e RH',
  'Regularização e Dívida Ativa',
  'MEI ou migração para ME',
  'Imposto de Renda',
  'Terceiro Setor ou assessoria política',
  'Preciso de orientação para escolher',
];
const deadlines = [
  'Nesta semana', 'Nos próximos 30 dias', 'Nos próximos 90 dias', 'Sem prazo definido',
];
const labels = {
  nome: 'Nome',
  empresa: 'Empresa ou organização',
  email: 'E-mail',
  servico: 'Serviço',
  necessidade: 'Como podemos ajudar',
  prazo: 'Prazo',
};

function BriefingSelect({ name, options, placeholder, required }) {
  return (
    <span className="briefing__select">
      <select name={name} required={required}>
        <option value="">{placeholder}</option>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
      <ChevronDown size={20} aria-hidden="true" />
    </span>
  );
}

export default function BriefingDialog() {
  const dialog = useRef(null);
  const trigger = useRef(null);
  const contactForm = useRef(null);
  const serviceForm = useRef(null);
  const title = useRef(null);
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [fields, setFields] = useState([]);

  useEffect(() => {
    if (!open) return;
    dialog.current.scrollTop = 0;
    const target = [contactForm.current.elements.nome, serviceForm.current.elements.servico, title.current][step - 1];
    target.focus({ preventScroll: true });
  }, [open, step]);

  function openDialog() {
    dialog.current.showModal();
    setOpen(true);
  }

  function closeDialog() {
    setOpen(false);
    trigger.current.focus({ preventScroll: true });
  }

  function review(event) {
    event.preventDefault();
    const needs = serviceForm.current.elements.necessidade;
    if (!needs.value.trim()) {
      needs.setCustomValidity('Descreva brevemente como podemos ajudar.');
      needs.reportValidity();
      return;
    }

    const contact = new FormData(contactForm.current);
    const service = new FormData(serviceForm.current);
    setFields(Object.entries(labels)
      .map(([name, label]) => [label, (contact.get(name) ?? service.get(name) ?? '').trim()])
      .filter(([, value]) => value));
    setStep(3);
  }

  const sendUrl = new URL(whatsappUrl);
  if (fields.length) {
    sendUrl.searchParams.set('text', [
      'Olá! Vim pelo site do Portal Contábil e gostaria de atendimento.',
      '',
      ...fields.map(([label, value]) => `${label}: ${value}`),
    ].join('\n'));
  }

  return (
    <>
      <button ref={trigger} className="button-cta briefing-trigger" type="button" aria-haspopup="dialog" aria-controls="briefing" onClick={openDialog}>
        Solicitar atendimento
        <ArrowUpRight size={20} aria-hidden="true" />
      </button>
      {createPortal(
        <dialog ref={dialog} id="briefing" className="briefing" aria-labelledby="briefing-title" onClose={closeDialog}
          onClick={(event) => {
            if (event.target === dialog.current) dialog.current.close();
          }}
        >
          <div className="briefing__panel">
            <header className="briefing__top">
              <p>Atendimento rápido</p>
              <button type="button" className="briefing__close" aria-label="Fechar atendimento" onClick={() => dialog.current.close()}>
                <XClose size={20} aria-hidden="true" />
              </button>
            </header>
            <div className="briefing__progress">
              <div className="briefing__track" role="progressbar" aria-label="Progresso do atendimento"
                aria-valuemin={0} aria-valuemax={3} aria-valuenow={step} style={{ '--progresso': `${step / 3 * 100}%` }}
              >
                <span className="briefing__fill" />
              </div>
              <span aria-live="polite">Etapa {step} de 3</span>
            </div>
            <h2 ref={title} id="briefing-title" tabIndex={-1}>{titles[step - 1]}</h2>
            <form ref={contactForm} hidden={step !== 1} onSubmit={(event) => {
              event.preventDefault();
              setStep(2);
            }}>
              <p>Seu rascunho fica nesta página ao fechar o formulário.</p>
              <label>Seu nome<input name="nome" autoComplete="name" required maxLength={100} pattern={String.raw`.*\S.*`} /></label>
              <label>Empresa ou organização <small>(opcional)</small><input name="empresa" autoComplete="organization" maxLength={120} /></label>
              <label>E-mail <small>(opcional)</small><input type="email" name="email" autoComplete="email" maxLength={150} /></label>
              <div className="briefing__actions">
                <button className="button-cta" type="submit">Continuar</button>
              </div>
            </form>
            <form ref={serviceForm} hidden={step !== 2} onSubmit={review}>
              <label>Qual serviço você procura?
                <BriefingSelect name="servico" options={services} placeholder="Selecione um serviço" required />
              </label>
              <label>Como podemos ajudar?
                <textarea name="necessidade" rows={4} maxLength={1200} required placeholder="Conte brevemente o que você precisa resolver."
                  onInput={(event) => event.currentTarget.setCustomValidity('')} />
              </label>
              <label>Prazo <small>(opcional)</small>
                <BriefingSelect name="prazo" options={deadlines} placeholder="Selecione se houver um prazo" />
              </label>
              <div className="briefing__actions briefing__actions--between">
                <button className="briefing__back" type="button" onClick={() => setStep(1)}>Voltar</button>
                <button className="button-cta" type="submit">Revisar solicitação</button>
              </div>
            </form>
            <div hidden={step !== 3}>
              <dl className="briefing__summary">
                {fields.map(([label, value]) => (
                  <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                ))}
              </dl>
              <div className="briefing__actions briefing__actions--edit">
                <button className="briefing__back" type="button" onClick={() => setStep(1)}>Editar dados</button>
                <button className="briefing__back" type="button" onClick={() => setStep(2)}>Editar serviço</button>
              </div>
              <a className="button-cta briefing__send" target="_blank" rel="noopener" href={sendUrl.href}>
                Abrir no WhatsApp
                <MessageCircle01 size={20} aria-hidden="true" />
              </a>
              <p>O WhatsApp abre com a mensagem pronta para você enviar.</p>
            </div>
          </div>
        </dialog>,
        document.body,
      )}
    </>
  );
}
