# Pendências

Atualizado em 2026-12-26. Ao concluir um item, apague-o. Ao surgir um novo, acrescente-o aqui.
O histórico do Google Ads (análises, linhas de base e o que já foi aplicado) está em `docs/google-ads-historico.md`, não aqui.

**Dono de cada assunto:** este arquivo é o único dono do Google Ads (todas as campanhas, conta "Prime Dermato", ID em `analytics.adsAccount` de `src/data/site.ts`) e do GA4 `G-PYB8EG1D9J`. O `PENDENCIAS.md` do clinicaprime só aponta para cá.
**Schema (dados estruturados):** cada entidade é do site cujo domínio está no `@id`. O Dr. Alexandre (`https://alexandreokubo.com.br/#person`) é deste repositório; a Prime (`https://primedermatologia.com/#clinica`) é do clinicaprime. O dono decide o tipo e as propriedades, e o outro site repete na mesma sessão (decisão de 11/12).

## Do lado do Dr. Alexandre
- [ ] Em janeiro, no Search Console: posição e cliques dos artigos de dezembro (foliculite, unha encravada inflamada, hidradenite supurativa, queloide; indexação pedida por ele até 10/12) e se a nova `/blog/` passou a receber cliques de busca.
- [ ] Unha encravada inflamada (`/blog/unha-encravada-inflamada/`, publicada em 08/12 com ilustrações da microporagem e do algodão; indexação pedida por ele em 08/12). Em janeiro, conferir no Search Console os termos "pomada para unha encravada" (5.400/mês) e "unha encravada inflamada" (4.400/mês) e se o artigo antigo perdeu posição.

### Site da Prime
Tudo o que é da Prime (site primedermatologia.com, perfil do Google da clínica, domínios, DNS, Search Console) está no `PENDENCIAS.md` do repositório `alyuok/clinicaprime`.

### Google Ads e GA4
- [ ] **Campanhas pausadas para as férias dele** (informado em 26/12); voltam em 04/01/2027: Marcação, Cisto e Micose. Unha encravada continua pausada. Prompts do Chrome: `docs/prompt-1-aplicar-google-ads-2026-12-26.md` (o aprovado em 14/12), `docs/prompt-2-analise-google-ads-2026-12-26.md` (só leitura, inclui `pages.dev`) e `docs/prompt-3-reativar-google-ads-2027-01-04.md`.
- [ ] Perguntar à recepção quantas consultas vieram do Google Ads (OK dele em 14/12; a pergunta fica com ele ou com a recepção). A conversão é clique em botão, e até 21/11 cada clique no "Agendar" do cabeçalho contava como conversão do Doctoralia (análise de 09/12 no histórico).
- [ ] **Aplicar no Google Ads o que ele aprovou em 14/12** (a sessão do Claude não tem acesso à conta; fazer pelo Claude do Chrome ou por ele):
  - Marcação: negativas plano de saúde, residência, curso, vaga, emprego e salário. "hospital" não se negativa.
  - Remover as ações de conversão "Lead WhatsApp" e "agendamento" (configuração incorreta, secundárias, nenhuma campanha usa; último sinal do "agendamento" em 15/02/2023).
  - Marcação: nome da empresa "Okubo Dermatologia" (18 caracteres) no lugar de "Dr. Alexandre Okubo", que foi reprovado.
- **Orçamento da Marcação:** fica em R$ 30,00/dia (decisão dele em 14/12). A subida para R$ 40,00 só volta à pauta se ele pedir.
- **Unha encravada:** continua pausada (decisão dele em 14/12). Se um dia voltar, não negativar "o que fazer", dor, pus, inflamada.
- [ ] **Análise de 22/12** (ainda não rodada em 26/12; usar o prompt 2, até o último dia antes da pausa), com a base a partir de 21/11 (as conversões de antes estavam infladas). Antes, ler o Histórico de alterações para separar o que a agência fez.
  - Custo por conversão das campanhas ativas (Marcação, Cisto, Micose). Em 25/11 a 08/12: Marcação R$ 83,25, Cisto R$ 34,00, Micose R$ 54,17.
  - Cisto: força do anúncio (era "Médio"; descrição com CRM e RQE fixada em 09/12).
  - Micose: grupo "Laser" (21 cliques e 0 conversões de 25/11 a 08/12) e força dos anúncios depois de soltar a fixação dos títulos (09/12).
  - Marcação: decidir sobre "consulta com dermatologista" (R$ 182 por conversão de 08 a 24/11, com a conversão ainda inflada); ler o teste de 18/11 ("melhores dermatologistas sp" reativada, "melhores dermatologistas" e "dermatologista particular"); conferir se as negativas aprovadas em 14/12 entraram.
  - Marcação: Perus, Guaianases e "são miguel" foram negativados por erro do prompt de 25/11 (são bairros da capital, longe da clínica; 4 cliques e R$ 11 sem conversão). Remover se ele preferir a regra de não negativar bairros da capital.
- [ ] Ele: conferir no Google Ads se há conversões antigas vindas de `pages.dev` (conversões segmentadas por URL da página) e desconsiderá-las na análise (P-01 do Reversa). Ainda não feito em 14/12; precisa sair antes da análise de 22/12.
- [ ] Google Ads (opcional): frase de destaque "Teleconsulta e segunda opinião".
- [ ] GA4 (opcional): testar o aviso de cookies e o botão "Aceitar" numa janela anônima (no teste de 23/11 o consentimento já estava salvo).

**Regras do Google Ads e do GA4**
- A agência continua com acesso à conta e só altera campanhas com autorização dele (informado em 08/12).
- Eventos da calculadora (`proteina_calculo`, `proteina_alimento`, `proteina_rotulo`, `proteina_pdf`, `proteina_triagem_bloqueio`): não marcar como principais nem importar no Ads (são uso da ferramenta, não agendamento).
- Não usar público de quem usou a calculadora para remarketing (política do Google para saúde em anúncios personalizados).
- A mensagem de WhatsApp da Micose, criada em 18/11, fica como está (decisão dele, 25/11).
- Nomes de profissionais que converteram e não foram negativados ("clínica marina hayashida dermatologia" e "rafael rezende rocha de oliveira", 1 clique cada): deixar como estão, salvo se ele disser que são colegas da Prime.

### Redes
- [ ] Carrosséis do Instagram (estilo tweet, aprovados em 02/12): 6 prontos: queda de cabelo, melasma e micose de unha (02/12, revisão de linguagem aprovada em 13/12); toxina botulínica, olheiras e rosácea (aprovados em 13/12, depois da revisão de linguagem), gerador em `scripts/carrossel/`. Link da bio conferido por ele e bio igual em todos os canais (14/12): prontos para postar.

### Cadastros
- [ ] Avaliações no Google do perfil pessoal dele no endereço da Clínica Portugal ("Dr. Alexandre Okubo Dermatologista", Santo André): 40 em 14/11 e 59 em 30/11, nota 4,9 (19 em 16 dias, cerca de 1,2 por dia). Perfil: https://maps.app.goo.gl/eBLbLwwCppLfJYAk8 (o mesmo cid já em site.ts), link de avaliação https://g.page/r/CcPGJf_S_L3wEAI/review. Nova medição em 18/12 (lembrete agendado). As avaliações da Prime estão no `PENDENCIAS.md` do clinicaprime.
- Perfil pessoal do Dr. Alexandre no endereço da Prime: cancelado em 09/11 (dois perfis no mesmo endereço disputam a mesma vaga no Maps). Não recriar.

### Site (auditoria de 29/10)
- [ ] Foto da equipe: a do grupo enviada em 29/10 não pode ser usada (Carla Okubo aparece, com a mão no ombro dele). Se quiser foto da equipe no site, tirar outra só com ele e as funcionárias.
- [ ] Para completar as páginas das unidades: horários, metrô e estacionamento, acessibilidade, convênios da Clínica Portugal e regras de cancelamento. Ele marcou como feito em 14/12, mas os dados não chegaram ao Claude: pedir o texto.

## Do lado do Claude (próximas sessões)

### Regras permanentes
- **Foco em SEO e GEO (regra fixa, muito importante, pedido dele em 10/11):** todo artigo e página existe para ser encontrado no Google e citado por ferramentas de IA. Qualquer texto novo ou revisão de linguagem preserva isso: H1 e title com o termo que as pessoas buscam (e o local, quando couber); `answer` direto no topo; subtítulos no formato das perguntas reais; nome popular ao lado do termo técnico; links internos com âncora descritiva; números com fonte. Nunca trocar um termo buscado por sinônimo só para evitar repetição, nem cortar a resposta direta para deixar o texto mais "literário". Também no `CLAUDE.md`.
- Ao terminar qualquer artigo ou página, rodar um agente separado para revisar a linguagem com `docs/glossario-cliches-ia.md` (não aparentar IA) antes de mandar a prévia. Pedido dele em 09/11; também no `CLAUDE.md`.

### Aguardando decisão dele
- [ ] Rosácea no couro cabeludo: seção publicada em 25/12 no artigo `/blog/rosacea/`; em 26/12 a tela do Search Console já mostrava "Indexação solicitada", mas o último rastreamento era anterior a 25/12; conferir se o Google releu. No fim de janeiro, conferir no Search Console "rosácea no couro cabeludo" (110 buscas/mês), "couro cabeludo vermelho" (720) e "ardência no couro cabeludo" (590).
- [ ] **Quatro artigos sem impressões no Google** (medição de 26/12 em `docs/gsc-2026-12-26.md`): psoríase, olheiras, carcinoma basocelular e espinocelular, queda de cabelo. Reindexação das quatro URLs pedida por ele em 26/12, depois da publicação dos links. Links internos publicados em 26/12, com o aprovado dele: 3 para psoríase, 4 para carcinoma e 1 para olheiras (em melasma). Em janeiro, conferir se o Google releu as quatro (o último rastreamento era de 22/11 a 02/12) e se voltaram a ter impressões; se foram relidas e continuam sem aparecer, rever o conteúdo.
- [ ] Cisto sebáceo: medido em 26/12, sem ganho de posição (artigo 51,9; página de retirada 34,5, com 5 cliques). Medir de novo em janeiro antes de mexer.
- [ ] Câncer de pele (`/blog/cancer-de-pele/`, Dezembro Laranja): falta ele linkar o artigo no post do Instagram do início de dezembro (ainda não feito em 14/12; perde o sentido depois de 31/12).
- [ ] Ceratose actínica (`/blog/ceratose-actinica/`, publicada em 27/11). Termo principal "ceratose actínica" (22.200 buscas por mês no Brasil, contra 8.100 de "queratose actínica"): conferir no Search Console em janeiro. Semanas de uso do imiquimode e intervalo de reavaliação depois do primeiro mês: ele marcou como respondido em 14/12, mas a resposta não chegou ao Claude (o texto não traz número).
- [ ] Acne na mulher adulta (`/blog/acne-na-mulher-adulta/`, publicada em 27/11). O OpenSEO não devolveu volume de busca para os termos (só dificuldade, de 13 a 54); conferir no Search Console em janeiro. Quais exames hormonais específicos pede e se pede contracepção durante a isotretinoína: ele marcou como respondido em 14/12, mas a resposta não chegou ao Claude (o texto não cita).
- [ ] Ele validar o conteúdo médico novo das seções "Nem todo" (unha encravada, acne, alimentação, canetas, queda de cabelo), da revisão de 10/11, e a frase da Clínica Portugal na página de micose ("consulta e tratamento com remédio").
- [ ] Próximos temas (proposta de 01/12/2026, volumes de busca mensais no Brasil pelo OpenSEO, todos com concorrência baixa). A primeira fila foi toda publicada em dezembro: foliculite (08/12), hidradenite supurativa e queloide (10/12), alopecia areata, hiperidrose e alopecia cicatricial (12/12). O próximo tema sai das listas abaixo, com escolha dele (em 14/12 ele pediu outras opções além do molusco):
  1. Molusco contagioso: 110.000 (perguntar se atende criança e faz curetagem).
  2. Queratose pilar: 60.500.
  3. Estrias: 49.500 (lasers da Prime).
  4. Pano branco e pitiríase versicolor: 40.500 cada.
  5. Líquen plano: 33.100.
  6. Alopecia frontal fibrosante em artigo próprio (8.100), só se o Search Console de janeiro mostrar demanda.
  Opções novas de 14/12 (OpenSEO, Brasil, concorrência baixa salvo indicação):
  7. Milium (bolinhas brancas no rosto): 165.000.
  8. Disidrose: 74.000.
  9. Hemangioma e angioma rubi (pinta vermelha na pele): 60.500 e 12.100.
  10. Pitiríase rósea: 49.500.
  Procedimentos ficam no site da Prime, para não competir com ele: preenchimento labial (40.500) e laser de CO2 (27.100) já têm página lá (`/tratamentos/preenchimento-labial/` e `/tratamentos/rejuvenescimento-a-laser/`). Depilação a laser (90.500) também já tem página lá (`/estetica/depilacao-a-laser/`). Em 14/12 os temas 1 a 10 foram conferidos contra as 25 páginas da Prime: nenhuma trata deles (o milium só aparece numa linha da página de limpeza de pele; o líquen plano pilar, na de tricoscopia).
  Fora: herpes labial (201.000), escabiose e impetigo (135.000 cada) e sarna (74.000), muita visita e pouca consulta; dermatite seborreica (110.000) já está no artigo de dermatite, conferir no Search Console se ele aparece para o termo antes de escrever outro; vitiligo sem volume no OpenSEO.
- [ ] Alopecia cicatricial (`/blog/alopecia-cicatricial/`, publicada em 12/12; linkada no "Leia também" da dermatologia clínica e nos artigos de queda de cabelo, alopecia areata e foliculite). Em janeiro, conferir no Search Console "alopecia frontal fibrosante" (8.100/mês), "foliculite decalvante" (5.400), "alopecia cicatricial" (3.600), "alopecia por tração" (3.600) e "líquen plano pilar" (2.400); se a frontal fibrosante tiver muitas impressões, propor artigo próprio. Indexação pedida por ele em 12/12. Protetor solar na frontal fibrosante: ele marcou como respondido em 14/12, mas a resposta não chegou ao Claude. Opcional: alinhar a lista de exames do artigo de queda de cabelo com a da alopecia cicatricial (precisa do "pode").
- [ ] Hiperidrose (`/blog/hiperidrose/`, publicada em 12/12; linkada no "Leia também" da dermatologia clínica e no artigo de toxina botulínica). Em janeiro, conferir no Search Console "hiperidrose" (33.100/mês), "suor excessivo" (12.100), "hiperidrose tratamento" (2.900) e "hiperidrose palmar" (1.300), e se a seção de hiperidrose do artigo de toxina perdeu ou ganhou impressões. Indexação pedida por ele em 12/12.
- [ ] Alopecia areata (`/blog/alopecia-areata/`, publicada em 12/12; linkada no "Leia também" da dermatologia clínica e no artigo de queda de cabelo). Em janeiro, conferir no Search Console "alopecia areata" (40.500/mês), "falha na barba" (2.900), "alopecia areata universal" (1.600) e "alopecia areata tratamento" (1.900). Indexação pedida por ele em 12/12.
- [ ] Repetir a medição de `docs/medicao-2026-10-30.md` em janeiro de 2027, com os mesmos termos e pontos.

### Manutenção
- O "Leia também" da dermatologia clínica voltou a crescer: 18 links em 12/12 (foliculite, hidradenite, alopecia areata, hiperidrose e alopecia cicatricial entraram sem sair nenhum). A cirurgia dermatológica ganhou queloide e unha encravada inflamada. Em 26/12 os dados não bastaram para cortar (12 cliques em 45 artigos): rever com a medição de janeiro.
  A escolha deve seguir os dados do Search Console, que ele vai enviar.
- Artigo novo entra no tema certo do `/blog/`: se for de Pele e não for "doença", acrescentar o slug em `POR_SLUG` de `src/pages/blog/index.astro`.
- [ ] Atualizar `LAST_REVIEWED` em `site.ts` sempre que ele revisar o conteúdo institucional.

### Análise do Reversa (09/12)
Relatório só no Mac dele, fora do git: `_reversa_sdd/confidence-report.md` (achados P-xx).
Publicados em 12/12, com o aprovado dele: P-01 (linha da trava no `CLAUDE.md`), P-02 e P-03 (schema `Person` e `@id` da Prime), P-07 (conferência dentro do `npm run build`), P-08 (404) e P-09 (categoria validada; avisos de answer e fontes).
- Fontes sem DOI nem PubMed que ficam (o build avisa): hcplive.com (canetas emagrecedoras; o resumo do EADV 2026 ainda não está no PubMed em 14/12, trocar quando sair) e tbca.net.br (tabela de alimentos da calculadora, sem equivalente no PubMed). As sete `answer` com 4 frases foram reduzidas a 3 em 14/12, com o "pode" dele, sem mudar o conteúdo.
- [ ] Titles e descrições: duas rodadas publicadas (12 e 13/12, aprovado dele). Campo `seoTitle` em 22 artigos (H1 completo mantido); artigos, páginas de serviço, de destino e institucionais sem o sufixo " | Dr. Alexandre Okubo" (ficam com ele abordagem, blog e Onde atendo); todas as descrições até 155 caracteres. Em janeiro, ver no Search Console o CTR dos artigos e das páginas de destino (micose de unha, unha encravada, cisto sebáceo) e, na análise do Google Ads de 22/12, o índice de qualidade dessas páginas. Detalhes cortados das descrições, se ele quiser de volta: Dezembro Laranja (câncer de pele), cirurgia (hiperidrose), espironolactona (acne na mulher adulta).
- [ ] Itens recuperados das branches antigas em `docs/registro-branches-antigas.md`: ele marcou como conferidos em 14/12; falta dizer o que entra no `CLAUDE.md` (28/10 a 01/11, nunca entraram na `main`): técnicas de xantelasma, verrugas, pintas e cistos (entram no `CLAUDE.md` só se ele confirmar); campanha da Meta "Canetas Emagrecedoras" (recomendação de pausar) e a de micose no Instagram; plano do Instagram de 90 dias (artifact de 29/10). As 25 branches antigas (e as 19 do clinicaprime) foram apagadas em 13/12 pelo Claude do Chrome, com o prompt `docs/prompt-apagar-branches-github-2026-12-13.md`; sobraram `main`, `rascunhos` e `claude/upbeat-mccarthy-21mjnl`.
