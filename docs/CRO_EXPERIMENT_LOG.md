# Histórico de experimentos de CRO

Memória institucional dos testes de conversão do Casa Prática Eletro.

## Regra permanente

**Nunca executar duas mudanças relevantes de CRO ao mesmo tempo.**

Ciclo obrigatório de todo experimento:

1. Hipótese  
2. Implementação  
3. Deploy  
4. Janela de observação  
5. Veredito  
6. Registrar aprendizado (este log)  
7. Só então iniciar o próximo experimento  

Parece lento; em afiliados, costuma ser mais consistente do que várias mudanças simultâneas.

**Regra de agente:** `.cursor/rules/cro-um-experimento-por-vez.mdc`

**Regra operacional:** um experimento ativo por vez no funil comercial medido. Registrar o veredito **antes** de abrir o próximo ID. Não reinterpretar critérios depois de ver os números — ver o protocolo de cada experimento.

**Culturas em paralelo (não misturar na mesma janela):**

| Arquitetura / SEO / Patrimônio | Growth / CRO |
|--------------------------------|--------------|
| Base sólida, conteúdo, clusters | Hipótese → experimento → medição → decisão |
| Pode seguir em frentes não comerciais | Congela o funil sob teste durante a janela |

---

## Log

A tabela abaixo é o registro histórico. As colunas Resultado e Decisão permanecem como foram escritas enquanto os testes estavam abertos. O status vigente está na seção [Encerramento administrativo](#encerramento-administrativo).

| ID | Hipótese | Alteração | Resultado | Decisão |
|----|----------|-----------|-----------|---------|
| **CRO-001** | Aproximar o CTA do momento da decisão aumenta os cliques afiliados | CTA afiliado único no Hero dos hubs Melhores (5 bocas, 4 bocas, mesa de vidro), SSOT via `featuredHeroProduct` | **Parcialmente encerrado no 5 bocas** (17/ago/2026): a URL `/melhores/melhor-fogao-5-bocas/` não era a dona da intenção — ranking fica na home. Janela segue só em 4 bocas e mesa de vidro. | Aguardando janela nas 2 URLs restantes |
| **CRO-002** | Oferta direta na tabela comparativa da Home aumenta a captura de intenção de compra sem reduzir de forma relevante os cliques dos cards | Coluna “Onde comprar” na tabela da Home (5 CTAs SSOT); microcopy do CTA do hero e rótulo do bloco comercial | **Em observação** (17/set/2026) | Aguardando janela na Home (`/`). Sem veredito. |
| **CRO-003** | Explicitar a vantagem própria de cada produto pode facilitar a comparação e a decisão | Somente os textos `benefits` dos três cards em `/melhores/melhor-fogao-5-bocas/` (`commercialGuideBlocks.ts`) | **Implementado, auditado e aprovado; aguardando publicação** (06/nov/2026) | Sucesso não declarado — depende de dados posteriores comparáveis |
| **CRO-004** | Replicar a anatomia de CTA/frete do cooktop 5 bocas (alta conversão orgânico→afiliado) nos hubs 4 bocas, mesa de vidro e na página Atlas aumenta `affiliate_click` sem alterar o CRO-003 | Microcopy de frete/entrega nos CTAs acima da dobra + trust lines objetivas; Atlas com Mônaco + Atenas (ML+Shopee) acima da dobra | **Em andamento** (25/nov/2026) | Aguardando janela pós-deploy |

---

## Encerramento administrativo

Formalizado em **16/10/2026**, na edição deste arquivo. Essa é a data da decisão documental. Não é data de deploy nem data de publicação.

A verificação da Home publicada (`https://casapraticaeletro.com.br/`) também ocorreu em **16/10/2026**. Essa data permanece somente como evidência da página no ar. Não substitui esta formalização e não preenche a data de deploy.

| ID | Status atual | Resultado |
|----|----------------|-----------|
| **CRO-001** | Encerrado administrativamente — resultado inconclusivo | Inconclusivo. Sem sucesso, neutralidade ou fracasso. |
| **CRO-002** | Encerrado administrativamente — resultado inconclusivo | Inconclusivo. Sem sucesso, neutralidade ou fracasso. |

Nenhum dos dois permanece em observação, aguardando janela ou ativo. O encerramento não autoriza alteração de página, CTA, card, tabela ou link de afiliado. Não cria experimento novo.

### CRO-001

Encerrado por mudança de estratégia e de contexto de avaliação. Não usar este experimento como justificativa automática para alterações futuras.

A data de deploy continua sem registro. Os commits citados abaixo são datas de repositório, não de publicação.

Inconsistências preservadas, sem resultado reconstruído:

- O protocolo soma ≥ 300 sessões em três URLs. O detalhe deste log, desde 17/08/2026, restringe a janela a `/melhores/melhor-fogao-4-bocas/` e `/melhores/melhor-fogao-mesa-de-vidro/`. O volume do protocolo não foi reescrito.
- O detalhe deste log registra que `/melhores/melhor-fogao-5-bocas/` saiu do teste porque a URL levava à Home, onde o ranking ficava. O commit `08ead6e`, de 24/09/2026, é só data de commit. Nele a Home deixa de montar os cards e a tabela. A Home verificada em 16/10/2026 não tinha esses blocos. A data em que isso foi ao ar não está confirmada.
- Não há baseline, sessões, cliques nem CTR registrados.

### CRO-002

Encerrado por incompatibilidade entre o desenho original e a Home atual. Na verificação de 16/10/2026, os cards de produtos e a tabela comercial previstos no protocolo não estavam na Home publicada. Não restaurar esses componentes para tentar concluir o experimento.

A data de deploy continua em branco. O registro de 17/09/2026 é a data em que o teste foi escrito neste log, não uma data de publicação. O commit `6d326d0`, de 17/09/2026, é a data em que o tratamento entrou no repositório. Também não é deploy.

O protocolo não definiu janela mínima nem volume mínimo. Os KPIs `comparison_table` e `product_card` com `page_type = home` não estavam presentes na Home verificada em 16/10/2026. Não há série de cliques, pedidos ou comissão atribuída a este teste.

A seção “Sprint B (só se CRO-001 = Sucesso)”, no final deste arquivo, permanece anotação histórica. Não será executada: o CRO-001 não recebeu veredito de sucesso.

---

## CRO-001 — detalhe

| Campo | Valor |
|-------|--------|
| Protocolo | [`docs/EXPERIMENTO_HERO_CTA_MELHORES.md`](./EXPERIMENTO_HERO_CTA_MELHORES.md) |
| Hipótese | Reduzir a distância entre a decisão (ranking 🥇) e a 1ª consulta de preço aumenta cliques / CTR afiliado |
| Escopo | Original: 3 hubs. **Desde 17/ago/2026:** `/melhores/melhor-fogao-4-bocas/`, `/melhores/melhor-fogao-mesa-de-vidro/` (`/melhores/melhor-fogao-5-bocas/` saiu do teste — 301 para a home) |
| KPI principal | **CTR Afiliado** = cliques afiliados ÷ sessões Melhores |
| Janela | 7 dias corridos **ou** ≥ 300 sessões (o que vier depois) |
| Sucesso | CTR Afiliado e/ou cliques afiliados sobem de forma significativa **sem** depender só de mais tráfego |
| Neutro | Variação fraca / ambígua |
| Fracasso | CTR e cliques ≈ iguais ou piores → hipótese de timing não confirmada |
| Não contaminação | Nenhum deploy de funil comercial nas páginas sob teste durante a janela |
| Data deploy | _preencher_ |
| Veredito final | _preencher após a janela_ |
| Próximo passo | Se sucesso → Sprint B (Hero outras money pages → Home → Reviews → Cards). Se não → nova hipótese (confiança / SKU / microcopy). Plano de conversão Melhores (bloqueado): [`docs/PLANO_POS_CRO_001_CONVERSAO_MELHORES.md`](./PLANO_POS_CRO_001_CONVERSAO_MELHORES.md) |

---

## CRO-002 — detalhe

| Campo | Valor |
|-------|--------|
| Nome | Sprint A — Home \| Máquina de Vendas Turbo 2.0 |
| Data de registro | 17/set/2026 |
| Página | `/` (Home). A Home permanece dona de “melhor fogão 5 bocas”. |
| Hipótese | Quando o usuário compara os três modelos na tabela da Home, oferecer um caminho direto para a oferta correspondente naquele mesmo ponto da decisão pode aumentar os cliques afiliados sem reduzir de forma relevante os cliques nos cards de produtos. |
| Objetivo | Aumentar a captura de intenção de compra na Home, tornando a oferta acessível diretamente no momento em que o usuário compara os três fogões. |
| Escopo | Somente `/`. **Não** inclui CRO-001 nem `/melhores/melhor-fogao-4-bocas/` nem `/melhores/melhor-fogao-mesa-de-vidro/`. |
| Alteração | (1) Hero: CTA “VER MELHOR PREÇO AGORA” → “Ver os modelos e ofertas”; continua âncora `#top-produtos`; **não** é link afiliado e **não** dispara `affiliate_click`. (2) Bloco comercial: rótulo “Escolha rápida” → “Modelos e ofertas”. (3) Tabela: coluna “Onde comprar” com CTA por linha, SSOT, mesmo `product_id` da linha. |
| SKUs / merchants | Electrolux FE5IG — Mercado Livre (sem Shopee). Brastemp BFS5NCR — Mercado Livre + Shopee. Consul CFS5NAB — Mercado Livre + Shopee. |
| Novos CTAs afiliados | **5** na tabela. Os 5 CTAs dos cards (`cta_position = product_card`) foram preservados. |
| Tracking | Evento existente `affiliate_click`. Tabela: `cta_position = comparison_table`, `page_type = home`, mais `product_id`, `merchant`, `cta_type`. Sem evento novo. |
| KPI principal | `affiliate_click` com `page_type = home` e `cta_position = comparison_table` |
| KPI secundário | `affiliate_click` com `page_type = home` e `cta_position = product_card` |
| Métricas posteriores (quando disponíveis) | Sessões/usuários da Home; cliques afiliados; cliques por SKU, merchant e posição; clique/conversão nos painéis ML/Shopee; comissão gerada. **Não registrar venda como resultado deste experimento até haver dado.** |
| Sucesso / neutro / fracasso | **Não declarar agora.** Análise futura: Home `comparison_table` × `product_card`; quando possível, `affiliate_click` × painéis Mercado Livre/Shopee. |
| Pergunta do experimento | Dar acesso à oferta diretamente na tabela comparativa aumenta a captura de intenção de compra na Home? |
| Não contaminação | Não alterar CRO-001, as 2 URLs Melhores restantes, `products.ts`, SmartRecommendations, Header/Footer, URLs, canonical, schema, metadados nem links afiliados existentes. |
| Data deploy | _preencher após ir a produção_ |
| Veredito | **Em observação** — sem vencedor nem perdedor |

---

## CRO-003 — detalhe

| Campo | Valor |
|-------|--------|
| Nome | CRO-003 — Clareza dos benefícios nos cards comerciais |
| Data de registro | 06/nov/2026 |
| Página | `/melhores/melhor-fogao-5-bocas/` |
| Hipótese | Explicitar a vantagem própria de cada produto pode facilitar a comparação e a decisão. |
| Elemento alterado | Somente os textos `benefits` dos três produtos no bloco `melhor-fogao-5-bocas` em `src/data/commercialGuideBlocks.ts`. |
| Produtos | Electrolux FE5IG, Brastemp BFS5NCR e Consul CFS5NAR |
| Elementos preservados | Ordem, SKUs, imagens, links afiliados, badges, CTAs, tabela comparativa, SEO (H1/title/description) e eventos/atributos GA4 |
| Tracking | Evento existente `affiliate_click`. Sem evento novo. |
| Métrica principal | `affiliate_click` filtrado pelo caminho da página `/melhores/melhor-fogao-5-bocas/` e posição `product_card` |
| Limitação | Eventos não representam vendas; tráfego interno ainda não está completamente separado |
| Situação | Implementado, auditado e aprovado; aguardando publicação |
| Data deploy | _preencher após ir a produção_ |
| Veredito / sucesso | **Não declarado.** Depende de dados posteriores comparáveis. Não declarar sucesso, neutralidade ou fracasso antes da janela pós-publicação. |
| Não contaminação | Não alterar outros CTAs, ordem dos produtos, links, badges, tabela, SEO nem demais páginas durante a janela de observação deste experimento |

---

## CRO-004 — detalhe

| Campo | Valor |
|-------|--------|
| Nome | CRO-004 — Escala do padrão Cooktop 5 bocas |
| Data de registro | 25/nov/2026 |
| Páginas | `/melhores/melhor-fogao-4-bocas/`, `/melhores/melhor-fogao-mesa-de-vidro/`, `/fogao-atlas-e-bom/` |
| Hipótese | A microcopy objetiva de preço/frete/entrega nos CTAs acima da dobra (padrão que converteu ~50% dos cliques orgânicos em `/melhores/melhor-cooktop-5-bocas/`) aumenta `affiliate_click` nessas URLs comerciais com CTR/conversão fracos. |
| Elemento alterado | (1) `mlCtaText`/`shopeeCtaText` frete nos cards/hero dos dois hubs Melhores; (2) trust lines dos cards nesses hubs; (3) `freightCta` nas justificativas; (4) blocos Atlas acima da dobra com Mônaco + Atenas (ML+Shopee) e microcopy de voltagem/frete. |
| Elementos preservados | CRO-003 (`/melhores/melhor-fogao-5-bocas/` benefits e CTAs); URLs/rotas; contrato base de `affiliate_click` (`product_id`, `merchant`, `cta_type`, `cta_position`, `page_type`); short links em `products.ts`. |
| Tracking | Evento existente `affiliate_click` + parâmetro aditivo `page_slug` (Frente 2). |
| KPI principal | `affiliate_click` com `page_slug` ∈ {`/melhores/melhor-fogao-4-bocas`, `/melhores/melhor-fogao-mesa-de-vidro`, `/fogao-atlas-e-bom`} |
| KPI secundário | Taxa clique orgânico GSC → `affiliate_click` por URL; cliques com `cta_position` = `hero` / `product_card` / `offer_block` |
| Janela | ≥ 14 dias corridos pós-deploy **ou** evidência clara no GA4 (o que vier depois), sem novo CRO no funil medido |
| Sucesso | Subida relevante de `affiliate_click` (e/ou taxa orgânico→afiliado) nas 3 URLs **sem** depender só de mais tráfego |
| Neutro | Variação fraca / ambígua |
| Fracasso | Cliques afiliados ≈ iguais ou piores → hipótese de microcopy/anatomia não confirmada nesses destinos |
| Não contaminação | Não alterar CRO-003, Home, hubs cooktop, nem novos experimentos CRO no funil medido durante a janela |
| Data deploy | _preencher após ir a produção_ |
| Veredito | **Em andamento** — sem vencedor nem perdedor |

---

## Como usar este log

1. Antes de um novo teste: ler IDs anteriores — **não** repetir hipóteses já refutadas sem motivo novo.
2. Abrir `CRO-00N` só com protocolo (hipótese, KPIs, critérios, janela) **antes** do deploy.
3. Preencher Resultado e Decisão na mesma linha da tabela ao fechar o experimento.
4. Procurar padrões ao longo do tempo (ex.: timing vs. cor de botão vs. microcopy).

---

## Sprint B (só se CRO-001 = Sucesso) — anotada, não executar

1. Hero das demais money pages  
2. Home (se alimentar os hubs)  
3. Reviews  
4. Cards  
