import React, { useState } from 'react';
import { ChevronDown } from '@untitledui/icons';
import './FaqSection.css';

const questions = [
  {
    question: 'Como funciona a abertura de empresa em Manaus com o Portal Contábil?',
    answer: 'Começamos pela sua atividade e pelo endereço da empresa para orientar a escolha do CNAE, do tipo de empresa e do regime tributário. Depois, acompanhamos o registro, a obtenção do CNPJ, as inscrições e os alvarás exigidos para a sua atividade em Manaus.',
  },
  {
    question: 'Já tenho contador. É difícil transferir minha contabilidade para vocês?',
    answer: 'Com a sua autorização, alinhamos a data da troca, orientamos o repasse de documentos e acessos pelo contador atual e revisamos os prazos em andamento. Você acompanha o que já foi recebido e o que ainda falta para concluir a transição.',
  },
  {
    question: 'Quando sou obrigado a migrar de MEI para Microempresa (ME)?',
    answer: 'Quando a empresa deixa de cumprir as condições do MEI, por exemplo, ao ultrapassar o limite de faturamento ou passar a exercer uma atividade não permitida. A data em que o desenquadramento produz efeitos depende do motivo e, em caso de excesso de receita, do valor excedido. Nossa equipe verifica qual enquadramento se aplica e orienta a transição.',
  },
  {
    question: 'Vocês ajudam a regularizar CNPJ inapto ou dívidas na Dívida Ativa?',
    answer: 'Sim. Identificamos o motivo da inaptidão e as pendências do CNPJ, orientamos a entrega de declarações em atraso e avaliamos as opções de pagamento ou parcelamento junto ao órgão responsável pela dívida.',
  },
  {
    question: 'Como funciona a contabilidade para Terceiro Setor, ONGs e assessoria política?',
    answer: 'Organizamos os registros contábeis, a documentação de receitas e despesas e as demonstrações necessárias à prestação de contas. Para associações, ONGs, institutos e mandatos, ajustamos o acompanhamento às obrigações e aos prazos de cada entidade ou atividade.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section className="framed-panel faq" id="duvidas" aria-labelledby="faq-title" tabIndex={-1}>
      <div className="faq__inner portal-container">
        <h2 data-scroll-reveal="text" id="faq-title">Dúvidas frequentes sobre nossa assessoria.</h2>
        <div className="faq__items">
          {questions.map(({ question, answer }, index) => {
            const expanded = index === openIndex;
            const answerId = `faq-answer-${index}`;

            return (
              <div className="faq__item" data-scroll-reveal="item" key={question}>
                <h3>
                  <button
                    className="faq__question"
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex((current) => current === index ? null : index)}
                  >
                    {question}
                    <ChevronDown className="accent-icon" width={24} height={24} aria-hidden="true" />
                  </button>
                </h3>
                <p className="faq__answer" id={answerId} hidden={!expanded}>{answer}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
