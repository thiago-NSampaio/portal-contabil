import React, { useState } from 'react';
import {
  ArrowRight, Briefcase01, Building07, Calculator, File06, FileCheck02,
  MessageCircle01, PauseCircle, PlayCircle, Users03,
} from '@untitledui/icons';
import { whatsappUrl } from './contact.js';
import './ServicesSection.css';

const marqueeLines = [
  'ABERTURA DE EMPRESAS • SIMPLES NACIONAL • REGULARIZAÇÃO DE CNPJ • DÍVIDA ATIVA •',
  'IMPOSTO DE RENDA • DEPARTAMENTO PESSOAL • MIGRAÇÃO MEI PARA ME • TERCEIRO SETOR •',
];

const services = [
  {
    id: 'empresas',
    title: 'Abertura, Alteração e Baixa de Empresas',
    description: 'Processo completo em Manaus, desde a escolha estratégica do CNAE até alvarás e inscrições.',
    icon: Building07,
  },
  {
    title: 'Gestão Contábil e Fiscal',
    description: 'Conciliação bancária, inventário, balanços, apuração de impostos e planejamento tributário.',
    icon: Calculator,
  },
  {
    title: 'Departamento Pessoal e RH',
    description: 'Admissões, folha de pagamento, pró-labore, distribuição de lucros, férias, 13º e eSocial.',
    icon: Users03,
  },
  {
    title: 'Regularização e Dívida Ativa',
    description: 'Diagnóstico e resolução de pendências no CPF e CNPJ, negociação de parcelamentos e saída da Dívida Ativa.',
    icon: FileCheck02,
  },
  {
    id: 'para-mei',
    title: 'Especialista em MEI e Migração para ME',
    description: 'Abertura de MEI, entrega da DASN-SIMEI e transição segura para Microempresa sem sustos.',
    icon: Briefcase01,
  },
  {
    id: 'terceiro-setor',
    title: 'Imposto de Renda e Terceiro Setor',
    description: 'Declaração de IRPF/IRPJ e contabilidade rigorosa para ONGs, associações e assessoria política.',
    icon: File06,
  },
];

export default function ServicesSection() {
  const [paused, setPaused] = useState(false);
  const MotionIcon = paused ? PlayCircle : PauseCircle;

  return (
    <section className="framed-panel services" id="servicos" aria-labelledby="services-title" tabIndex={-1}>

      <div className="services__inner">
        <h2 id="services-title">Soluções completas para cada fase da sua empresa.</h2>
        <ul className="services__grid">
          {services.map(({ id, title, description, icon: Icon }) => {
            const message = encodeURIComponent(`Olá! Gostaria de solicitar um orçamento para: ${title}.`);

            return (
              <li id={id} key={title}>
                <a
                  className="services__card"
                  href={`${whatsappUrl}?text=${message}`}
                  aria-label={`Solicitar orçamento: ${title}`}
                >
                  <Icon className="services__icon accent-icon" width={24} height={24} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </a>
              </li>
            );
          })}
        </ul>
        <div className="services__contact">
          <a className="button-cta services__contact-button" href={whatsappUrl}>
            <MessageCircle01 width={20} height={20} aria-hidden="true" />
            <span>Não sabe qual serviço precisa? Fale com um especialista</span>
          </a>
        </div>
      </div>
    </section>
  );
}
