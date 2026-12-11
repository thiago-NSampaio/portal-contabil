# AGENTS.md — Diretrizes do Projeto Portal Contábil (Stack React)

## 1. Visão Geral do Projeto
Este repositório contém a landing page institucional e de alta conversão do **Portal Contábil – Assessoria Política e Empresarial** (`@portalcontabil_e_p`), escritório localizado em **Manaus, Amazonas**.

## 2. Skills e Bibliotecas Locais Obrigatórias
* **Skill de Design (`frontend-design`):** Sempre ative e aplique os princípios visuais, hierarquia tipográfica, espaçamentos e microinterações da skill **`frontend-design`** ao criar ou editar componentes.
* **Skill de Auditoria (`audit-website`):** Utilize para validar SEO técnico, performance, acessibilidade e limpeza do build de produção (`dist/`).
* **Biblioteca de Ícones (`@untitledui/icons`):** Utilize exclusivamente os ícones da biblioteca **`@untitledui/icons`** já instalada em `node_modules/@untitledui/icons`, importando-os diretamente como componentes React (`import { IconName } from '@untitledui/icons'`).
  * **Proibido:** Não crie ícones improvisados e não importe fontes de ícones via CDN.

## 3. Regras Críticas de Execução (Stack React e Escopo Local)
* **Stack Tecnológica (React):** Todo o desenvolvimento deve ser feito em **React (Vite)** utilizando componentes modulares em `src/components/` (`.jsx` e `.css`), hooks nativos (`useState`, `useEffect`, `IntersectionObserver`) e assets organizados em `public/images/portal-contabil/`.
  * **Proibido:** Não gere arquivos HTML únicos monolíticos (`index.html` com CSS/JS inline). Mantenha a arquitetura limpa de componentes React.
* **Leitura Estritamente Local:** Ao analisar referências, leia **APENAS** os arquivos locais dentro das pastas `fluidy.site/` e `contabilizei.com.br/`, além de `public/images/portal-contabil/`, `node_modules/@untitledui/icons/` e `docs/`.
* **Proibido Acesso Web:** **NUNCA** acesse a internet, não abra URLs externas (`https://fluidy.site`, `https://contabilizei.com.br`, etc.) e não tente baixar pacotes externos da rede.

## 4. Direção de Arte e Arquitetura Híbrida
1. **Header & Estrutura (`fluidy.site/`):** Header fixo escuro com efeito glassmorphism (`backdrop-filter: blur`), logotipo vetorial branco e âmbar integrado, barra de progresso de scroll na base e painéis emoldurados modernos.
2. **Hero & Feeling (`contabilizei.com.br/`):** Hero full azul-marinho com foto assimétrica (curva inferior esquerda), comunicação direta, acessível e sem "contabilês".
3. **Identidade Visual e Conteúdo (Portal Contábil):** Paleta institucional e escopo real de serviços do escritório em Manaus.

## 5. Tokens Visuais Obrigatórios (Identidade Oficial Portal Contábil)
* **Primária Escura (Autoridade / Header / Hero / Rodapé):** `#14244B` (Azul-Marinho Oficial) e `#0B1326` (Azul-Marinho Profundo para base do rodapé).
* **Destaque Institucional da Marca (Badges, Sublinhados, Ícones, Barra de Progresso e Alertas):** `#F4B400` (Dourado Âmbar Oficial).
* **Conversão e Contato Exclusivo (Botões WhatsApp / Conversar):** `#ceff00` (Verde-Lima) / Hover: `#b8e600`.
  * *Regra de uso:* Use `#ceff00` **exclusivamente** nos botões de ação para iniciar conversa ou solicitar atendimento, sempre com texto e ícones em Azul-Marinho escuro (`#14244B`, `font-weight: 700`).
* **Fundo Geral:** `#F5F7FB` (Branco Gelo Matizado) | **Superfície / Cards:** `#FFFFFF` com borda `#DCE3F0`.
* **Texto Principal:** `#14244B` / `#1E293B` | **Texto Secundário:** `#5B6B88`.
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
* Use imagens otimizadas em `.webp` com `alt` descritivo e `loading="lazy"` abaixo da primeira dobra.
