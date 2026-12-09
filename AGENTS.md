# AGENTS.md — Diretrizes do Projeto Portal Contábil

## 1. Visão Geral do Projeto
Este repositório contém o desenvolvimento da landing page institucional e de alta conversão do **Portal Contábil – Assessoria Política e Empresarial** (`@portalcontabil_e_p`), escritório localizado em **Manaus, Amazonas**.

## 2. Skills e Bibliotecas Locais Obrigatórias
* **Skill de Design:** Sempre ative e aplique os princípios, heurísticas visuais e padrões de refinamento da skill **`frontend-design`** ao projetar layouts, hierarquia tipográfica, espaçamentos e microinterações.
* **Biblioteca de Ícones (`@untitledui/icons`):** Utilize exclusivamente os ícones da biblioteca **`@untitledui/icons`** já instalada localmente em `node_modules/@untitledui/icons`.
  * **Como aplicar em HTML único (`index.html`):** Leia os arquivos SVG correspondentes dentro de `node_modules/@untitledui/icons/` e incorpore-os como **SVG inline limpo** (`stroke="currentColor"`, `stroke-width="2"`, `width="20"` ou `"24"`), garantindo carregamento instantâneo sem dependências externas.
  * **Proibido:** Não crie ícones genéricos improvisados e não importe fontes de ícones via CDN.

## 3. Regras Críticas de Execução (Segurança e Escopo)
* **Leitura Estritamente Local:** Ao analisar referências, leia **APENAS** os arquivos locais dentro das pastas `fluidy.site/` e `contabilizei.com.br/` (HTML, CSS, JS e imagens locais), além de `node_modules/@untitledui/icons/` e arquivos na pasta `docs/`.
* **Proibido Acesso Web:** **NUNCA** acesse a internet, não abra URLs externas (`https://fluidy.site`, `https://contabilizei.com.br`, etc.) e não tente baixar bibliotecas ou pacotes via CDN/npm.
* **Stack Tecnológica:** Todo o código final da página deve ser gerado em **HTML5 semântico, CSS3 moderno e JavaScript puro (Vanilla JS)** em um único arquivo `index.html` (com CSS e JS inline), sem frameworks de runtime.

## 4. Direção de Arte e Arquitetura Híbrida
Toda criação ou edição de interface deve combinar três fontes específicas:
1. **Estrutura, Layout e Comportamento (`fluidy.site/`):** Replique o sistema de containers, proporções de tela, alinhamentos, bordas arredondadas, gradientes suaves, ritmo visual e microinterações/animações encontrados nos arquivos locais de `fluidy.site/`.
2. **Hero Section:** Estrutura visual, posicionamento e comportamento extraídos de fluidy.site/, utilizando exclusivamente as fotografias locais da pasta contabilizei.com.br/ para o destaque central, card lateral e avatares da equipe.
3. **Identidade Visual e Conteúdo (Portal Contábil):** Aplique a paleta institucional e o escopo real de serviços do escritório em Manaus.

## 5. Tokens Visuais Obrigatórios (Portal Contábil)
* **Primária Escura (Autoridade/Cabeçalho/Rodapé):** `#0F2342` (Azul-Marinho Profundo)
* **Primária Média (Links/Ícones/Destaques):** `#1D4ED8` (Azul Institucional)
* **Destaque da Marca (Selos/Detalhes):** `#F4B400 ` (Dourado Âmbar)
* **Conversão Principal (Botões WhatsApp):** `#ceff00` (Verde-lima) / Hover: `#b8e600`
* **Fundo Geral:** `#F8FAFC` (Branco Gelo)
* **Superfície / Cards:** `#FFFFFF` (Branco Puro) com bordas sutis `#E2E8F0`
* **Texto Principal:** `#1E293B` (Grafite Escuro) / **Texto Secundário:** `#64748B`
* **Tipografia:** `Plus Jakarta Sans` (títulos, pesos 700–800) e `Inter` (corpo, pesos 400–600), com fallback `system-ui, -apple-system, sans-serif`.

## 6. Conteúdo e Regras de Negócio da Marca
* **Identidade:** Portal Contábil – Assessoria Política e Empresarial.
* **Localização:** Manaus, AM (atendimento presencial e digital para todo o Amazonas).
* **Canal Oficial de Conversão (WhatsApp):** `(92) 98443-8918` (`https://wa.me`).
* **Instagram:** `@portalcontabil_e_p`.
* **Serviços Obrigatórios:**
  1. Abertura, Alteração e Baixa de Empresas (do CNAE aos alvarás em Manaus).
  2. Gestão Contábil e Fiscal (conciliação, balanços, apuração e planejamento tributário).
  3. Departamento Pessoal e RH (folha de pagamento, pró-labore, distribuição de lucros, 13º e eSocial).
  4. Regularização e Dívida Ativa (pendências no CPF/CNPJ e parcelamentos).
  5. Especialista em MEI e Migração para ME (formalização, DASN-SIMEI e transição sem sustos).
  6. Imposto de Renda e Terceiro Setor (IRPF/IRPJ, ONGs, associações e assessoria política).
* **Públicos-Alvo:** Autônomos e MEIs (incluindo parcerias locais como Moto+ Benefícios), Pequenas/Médias/Grandes Empresas e Terceiro Setor/Mandatos Políticos.
* **Diferenciais Técnicos:** Orientação clara sobre prazos fiscais e preparação para a Reforma Tributária (IBS/CBS).

## 7. Padrões de Qualidade e Responsividade
* Garanta adaptação fluida entre Desktop (`1440px`) e Mobile (`390px`), sem quebra horizontal (`overflow-x: hidden`).
* Mantenha botões de ação com altura mínima de `48px` para facilitar o toque em dispositivos móveis.
* Evite imagens genéricas de calculadoras ou pilhas de papel; priorize estética executiva, limpa e humanizada.
