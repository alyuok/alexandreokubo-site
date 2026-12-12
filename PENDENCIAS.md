# Pendências

Atualizado em 2026-12-11. Ao concluir um item, apague-o. Ao surgir um novo, acrescente-o aqui.
O histórico do Google Ads (análises, linhas de base e o que já foi aplicado) está em `docs/google-ads-historico.md`, não aqui.

**Dono de cada assunto:** este arquivo é o único dono do Google Ads (todas as campanhas, conta "Prime Dermato", ID em `analytics.adsAccount` de `src/data/site.ts`) e do GA4 `G-PYB8EG1D9J`. O `PENDENCIAS.md` do clinicaprime só aponta para cá.
**Schema (dados estruturados):** cada entidade é do site cujo domínio está no `@id`. O Dr. Alexandre (`https://alexandreokubo.com.br/#person`) é deste repositório; a Prime (`https://primedermatologia.com/#clinica`) é do clinicaprime. O dono decide o tipo e as propriedades, e o outro site repete na mesma sessão (decisão de 11/12).

## Do lado do Dr. Alexandre
- [ ] Em janeiro, no Search Console: posição e cliques dos artigos de dezembro (foliculite, unha encravada inflamada, hidradenite supurativa, queloide; indexação pedida por ele até 10/12) e se a nova `/blog/` passou a receber cliques de busca.
- [ ] Unha encravada inflamada (`/blog/unha-encravada-inflamada/`, publicada em 08/12 com ilustrações da microporagem e do algodão; indexação pedida por ele em 08/12). Em janeiro, conferir no Search Console os termos "pomada para unha encravada" (5.400/mês) e "unha encravada inflamada" (4.400/mês) e se o artigo antigo perdeu posição.

### Doctoralia
- [ ] Pôr alexandreokubo.com.br como site do perfil. Em 2026-10-30 o perfil só linkava a Prime.
- [ ] Corrigir "Consulta Dermatologia: a partir de R$ 0" (parece erro de cadastro; visto em 2026-10-28).

### Site da Prime
Tudo o que é da Prime (site primedermatologia.com, perfil do Google da clínica, domínios, DNS, Search Console) está no `PENDENCIAS.md` do repositório `alyuok/clinicaprime`.

### Google Ads e GA4
- [ ] **Ideia, precisa do OK dele:** perguntar à recepção quantas consultas vieram do Google Ads. A conversão é clique em botão, e até 21/11 cada clique no "Agendar" do cabeçalho contava como conversão do Doctoralia (análise de 09/12 no histórico).
- [ ] **Orçamento da Marcação:** continua em R$ 30,00/dia. A subida para R$ 40,00, autorizada em 25/11, foi adiada na análise de 09/12 ("Marcação a R$ 40: esperar"). Decidir na análise de 22/12. Se ele confirmar: Campanhas, clicar em "R$ 30,00/dia", 40,00, Salvar; anotar a data e a hora e reavaliar 7 dias depois.
- [ ] **Análise de 22/12**, com a base a partir de 21/11 (as conversões de antes estavam infladas). Antes, ler o Histórico de alterações para separar o que a agência fez.
  - Custo por conversão das campanhas ativas (Marcação, Cisto, Micose). Em 25/11 a 08/12: Marcação R$ 83,25, Cisto R$ 34,00, Micose R$ 54,17.
  - Cisto: força do anúncio (era "Médio"; descrição com CRM e RQE fixada em 09/12).
  - Micose: grupo "Laser" (21 cliques e 0 conversões de 25/11 a 08/12) e força dos anúncios depois de soltar a fixação dos títulos (09/12).
  - Marcação: decidir sobre "consulta com dermatologista" (R$ 182 por conversão de 08 a 24/11, com a conversão ainda inflada); ler o teste de 18/11 ("melhores dermatologistas sp" reativada, "melhores dermatologistas" e "dermatologista particular"); decidir as negativas que não entraram em 09/12 (plano de saúde, residência, curso, vaga, emprego, salário). "hospital" não se negativa: um termo com hospital converteu.
  - Marcação: Perus, Guaianases e "são miguel" foram negativados por erro do prompt de 25/11 (são bairros da capital, longe da clínica; 4 cliques e R$ 11 sem conversão). Remover se ele preferir a regra de não negativar bairros da capital.
  - Unha encravada (pausada em 09/12, 0 conversões com R$ 283,83): decidir se volta. Se voltar, não negativar "o que fazer", dor, pus, inflamada.
- [ ] "Lead WhatsApp" e "agendamento": ações de conversão com configuração incorreta, secundárias, que nenhuma campanha usa (último sinal do "agendamento" em 15/02/2023). Remover só com o OK dele.
- [ ] Nome da empresa "Dr. Alexandre Okubo" reprovado na Marcação: depende da mensagem completa (o "e mais 1" ainda não se leu). Texto alternativo ("Okubo Dermatologia", 18 caracteres) só com o OK dele.
- [ ] Ele: conferir no Google Ads se há conversões antigas vindas de `pages.dev` (conversões segmentadas por URL da página) e desconsiderá-las na análise (P-01 do Reversa).
- [ ] Google Ads (opcional): frase de destaque "Teleconsulta e segunda opinião".
- [ ] GA4 (opcional): testar o aviso de cookies e o botão "Aceitar" numa janela anônima (no teste de 23/11 o consentimento já estava salvo).

**Regras do Google Ads e do GA4**
- A agência continua com acesso à conta e só altera campanhas com autorização dele (informado em 08/12).
- Eventos da calculadora (`proteina_calculo`, `proteina_alimento`, `proteina_rotulo`, `proteina_pdf`, `proteina_triagem_bloqueio`): não marcar como principais nem importar no Ads (são uso da ferramenta, não agendamento).
- Não usar público de quem usou a calculadora para remarketing (política do Google para saúde em anúncios personalizados).
- A mensagem de WhatsApp da Micose, criada em 18/11, fica como está (decisão dele, 25/11).
- Nomes de profissionais que converteram e não foram negativados ("clínica marina hayashida dermatologia" e "rafael rezende rocha de oliveira", 1 clique cada): deixar como estão, salvo se ele disser que são colegas da Prime.

### Redes
- [ ] Carrosséis do Instagram (estilo tweet, aprovados em 02/12): 3 prontos (queda de cabelo, melasma, micose de unha), gerador em `scripts/carrossel/`. Antes de postar, conferir se o link da bio do Instagram leva a alexandreokubo.com.br, porque o último slide e as legendas mandam o leitor para lá.
- [ ] Usar a mesma bio em todos os canais: "Dr. Alexandre Okubo · Dermatologista · CRM-SP 90.743 · RQE 30.051 · alexandreokubo.com.br".

### Cadastros
- [ ] Avaliações no Google do perfil pessoal dele no endereço da Clínica Portugal ("Dr. Alexandre Okubo Dermatologista", Santo André): 40 em 14/11 e 59 em 30/11, nota 4,9 (19 em 16 dias, cerca de 1,2 por dia). Perfil: https://maps.app.goo.gl/eBLbLwwCppLfJYAk8 (o mesmo cid já em site.ts), link de avaliação https://g.page/r/CcPGJf_S_L3wEAI/review. Nova medição em 18/12 (lembrete agendado). As avaliações da Prime estão no `PENDENCIAS.md` do clinicaprime.
- Perfil pessoal do Dr. Alexandre no endereço da Prime: cancelado em 09/11 (dois perfis no mesmo endereço disputam a mesma vaga no Maps). Não recriar.

### Site (auditoria de 29/10)
- [ ] Foto da equipe: a do grupo enviada em 29/10 não pode ser usada (Carla Okubo aparece, com a mão no ombro dele). Se quiser foto da equipe no site, tirar outra só com ele e as funcionárias.
- [ ] Para completar as páginas das unidades: horários, metrô e estacionamento, acessibilidade, convênios da Clínica Portugal e regras de cancelamento.

## Do lado do Claude (próximas sessões)

### Regras permanentes
- **Foco em SEO e GEO (regra fixa, muito importante, pedido dele em 10/11):** todo artigo e página existe para ser encontrado no Google e citado por ferramentas de IA. Qualquer texto novo ou revisão de linguagem preserva isso: H1 e title com o termo que as pessoas buscam (e o local, quando couber); `answer` direto no topo; subtítulos no formato das perguntas reais; nome popular ao lado do termo técnico; links internos com âncora descritiva; números com fonte. Nunca trocar um termo buscado por sinônimo só para evitar repetição, nem cortar a resposta direta para deixar o texto mais "literário". Também no `CLAUDE.md`.
- Ao terminar qualquer artigo ou página, rodar um agente separado para revisar a linguagem com `docs/glossario-cliches-ia.md` (não aparentar IA) antes de mandar a prévia. Pedido dele em 09/11; também no `CLAUDE.md`.

### Aguardando decisão dele
- [ ] Cisto sebáceo revisado em 18/11 (seção de pomada e cisto inflamado, subtítulos em pergunta; reindexação pedida). No fim de dezembro, conferir no Search Console a posição de `/blog/cisto-sebaceo/` e `/retirada-de-cisto-sebaceo/` (eram 46 e 34) e a busca "pomada para cisto sebáceo inflamado".
- [ ] Câncer de pele (`/blog/cancer-de-pele/`, Dezembro Laranja): falta ele linkar o artigo no post do Instagram do início de dezembro.
- [ ] Ceratose actínica (`/blog/ceratose-actinica/`, publicada em 27/11). Termo principal "ceratose actínica" (22.200 buscas por mês no Brasil, contra 8.100 de "queratose actínica"): conferir no Search Console em janeiro. Ainda sem resposta dele: semanas de uso do imiquimode e intervalo de reavaliação depois do primeiro mês (o texto não traz número).
- [ ] Acne na mulher adulta (`/blog/acne-na-mulher-adulta/`, publicada em 27/11). O OpenSEO não devolveu volume de busca para os termos (só dificuldade, de 13 a 54); conferir no Search Console em janeiro. Ainda sem resposta dele: quais exames hormonais específicos pede e se pede contracepção durante a isotretinoína (o texto não cita).
- [ ] Ele validar o conteúdo médico novo das seções "Nem todo" (unha encravada, acne, alimentação, canetas, queda de cabelo), da revisão de 10/11, e a frase da Clínica Portugal na página de micose ("consulta e tratamento com remédio").
- [ ] Próximos temas (proposta de 01/12/2026, volumes de busca mensais no Brasil pelo OpenSEO, todos com concorrência baixa). Ordem por volume e chance de virar consulta ou procedimento. Já publicados: foliculite (08/12), hidradenite supurativa e queloide (10/12). Alopecia areata publicada em 12/12. Hiperidrose publicada em 12/12. Alopecia cicatricial publicada em 12/12. Primeira fila concluída; o próximo tema sai da segunda fila, com escolha dele.
  1. Hiperidrose (suor excessivo): 33.100 (pico de 40.500 a 60.500 de dezembro a março). "suor excessivo" 12.100 (de 18.100 a 27.100 no verão e cerca de 6.600 no inverno), "simpatectomia" 5.400, "hiperidrose tratamento" 2.900, "hiperidrose palmar" 1.300 (medição de 12/12). Já confirmado: toxina em axilas, mãos e pés. Hoje é só seção do artigo de toxina, sem nenhuma impressão no Search Console para "hiperidrose" ou "suor" de setembro a dezembro; artigo próprio disputa o termo.
  2. Alopecia cicatricial (decisão dele em 12/12: logo depois da hiperidrose). Um artigo só, com um subtítulo em pergunta para cada forma; separar a frontal fibrosante se o Search Console mostrar demanda. Volumes de 12/12: alopecia frontal fibrosante 8.100, foliculite decalvante 5.400, alopecia cicatricial 3.600, líquen plano pilar 2.400, foliculite dissecante 1.300, central centrífuga 1.000. Alopecia por tração (3.600 + 1.600) como seção ou artigo curto depois. Já confirmado: atende foliculite decalvante. Perguntar: biópsia do couro cabeludo no consultório, tratamento da frontal fibrosante, do líquen plano pilar, da decalvante e da dissecante.
  Segunda fila: molusco contagioso 110.000 (se atende criança e faz curetagem), queratose pilar 60.500, estrias 49.500 (lasers da Prime), pano branco/pitiríase versicolor 40.500 cada, líquen plano 33.100.
  Fora: herpes labial (201.000), escabiose e impetigo (135.000 cada) e sarna (74.000), muita visita e pouca consulta; dermatite seborreica (110.000) já está no artigo de dermatite, conferir no Search Console se ele aparece para o termo antes de escrever outro; vitiligo sem volume no OpenSEO.
- [ ] Alopecia cicatricial (`/blog/alopecia-cicatricial/`, publicada em 12/12; linkada no "Leia também" da dermatologia clínica e nos artigos de queda de cabelo, alopecia areata e foliculite). Em janeiro, conferir no Search Console "alopecia frontal fibrosante" (8.100/mês), "foliculite decalvante" (5.400), "alopecia cicatricial" (3.600), "alopecia por tração" (3.600) e "líquen plano pilar" (2.400); se a frontal fibrosante tiver muitas impressões, propor artigo próprio. Ele: pedir a indexação da URL no Search Console. Sem resposta: o que ele orienta sobre protetor solar na frontal fibrosante. Opcional: alinhar a lista de exames do artigo de queda de cabelo com a da alopecia cicatricial (precisa do "pode").
- [ ] Hiperidrose (`/blog/hiperidrose/`, publicada em 12/12; linkada no "Leia também" da dermatologia clínica e no artigo de toxina botulínica). Em janeiro, conferir no Search Console "hiperidrose" (33.100/mês), "suor excessivo" (12.100), "hiperidrose tratamento" (2.900) e "hiperidrose palmar" (1.300), e se a seção de hiperidrose do artigo de toxina perdeu ou ganhou impressões. Indexação pedida por ele em 12/12.
- [ ] Alopecia areata (`/blog/alopecia-areata/`, publicada em 12/12; linkada no "Leia também" da dermatologia clínica e no artigo de queda de cabelo). Em janeiro, conferir no Search Console "alopecia areata" (40.500/mês), "falha na barba" (2.900), "alopecia areata universal" (1.600) e "alopecia areata tratamento" (1.900). Ele: pedir a indexação da URL no Search Console.
- [ ] Repetir a medição de `docs/medicao-2026-10-30.md` em janeiro de 2027, com os mesmos termos e pontos.

### Manutenção
- O "Leia também" da dermatologia clínica voltou a crescer: 18 links em 12/12 (foliculite, hidradenite, alopecia areata, hiperidrose e alopecia cicatricial entraram sem sair nenhum). A cirurgia dermatológica ganhou queloide e unha encravada inflamada. Rever as duas listas com dados do Search Console no fim de dezembro e cortar o que não traz visita.
  A escolha deve seguir os dados do Search Console, que ele vai enviar.
- Artigo novo entra no tema certo do `/blog/`: se for de Pele e não for "doença", acrescentar o slug em `POR_SLUG` de `src/pages/blog/index.astro`.
- [ ] Atualizar `LAST_REVIEWED` em `site.ts` sempre que ele revisar o conteúdo institucional.

### Análise do Reversa (09/12)
Relatório só no Mac dele, fora do git: `_reversa_sdd/confidence-report.md` (achados P-xx).
- [ ] Schema (P-02 e P-03), dono: este repositório, pela regra do topo. Fazer numa sessão com os dois repositórios; código vai para a prévia e espera o aprovado.
  1. P-03: o Dr. Alexandre é `Person` aqui e `Physician` (tipo de organização) no clinicaprime, com o mesmo `@id`. Escolher aqui o tipo (`Person` ou `IndividualPhysician`) e repetir o mesmo no `src/data/schema.ts` do clinicaprime.
  2. P-02: usar aqui o `@id` do clinicaprime (`https://primedermatologia.com/#clinica`) no lugar de `/onde-atendo/prime-dermatologia/#clinic`.
- [ ] Recuperar o segundo lote de carrosséis (toxina botulínica, olheiras, rosácea), que está só na branch `claude/pendencias-md-8xddfz` (02/12), ou confirmar que foi abandonado (P-04). Conferir também `kind-galileo-q5dtdq`, `dazzling-faraday-hjcpu6`, `sharp-mendel-xfbt6n` e `youthful-tesla-ffkfic`, que têm commits fora da `main`.
- [ ] `npm run check` no build da Cloudflare; ele confirma o comando no painel (P-07).
- [ ] Encurtar os titles e as descrições mais longos, com o termo buscado no começo (P-06). É texto, então precisa do aprovado dele. Os maiores: suplemento para cabelo e unha (124), toxina botulínica (116, descrição com 288), vacina herpes-zóster (114).
- [ ] Página 404 sem canonical e com `noindex` (P-08). Validar o modelo do artigo no `content.config.ts` (P-09).
- [ ] Apagar as branches antigas do GitHub (25; 20 sem nada fora da `main`), inclusive `claude/zealous-cannon-zhcrnu-revisao`, criada por engano em 10/11 e ainda no GitHub em 11/12. Só com a confirmação dele (P-05); as sessões do Claude não têm permissão para apagar.
- [ ] Linha na seção Medição do `CLAUDE.md` sobre a trava de domínio do Analytics, publicada em 09/12: só mede em alexandreokubo.com.br; a prévia, os `*.pages.dev` e o `npm run dev` não carregam o gtag.js nem enviam eventos ou conversões (P-01).
