# Pendências

Atualizado em 2026-12-10. Ao concluir um item, apague-o. Ao surgir um novo, acrescente-o aqui.

**Dono de cada assunto:** este arquivo é o único dono do Google Ads (todas as campanhas, conta "Prime Dermato", ID em `analytics.adsAccount` de `src/data/site.ts`) e do GA4 `G-PYB8EG1D9J`. O `PENDENCIAS.md` do clinicaprime só aponta para cá.

## Do lado do Dr. Alexandre
- Indexação pedida por ele até 10/12: foliculite (republicada com a prática dele em 09/12), unha encravada inflamada, hidradenite supurativa, queloide, `/blog/` (página nova) e `/politica-editorial/`.
- [ ] Em janeiro, no Search Console: posição e cliques dos artigos de dezembro (foliculite, unha encravada inflamada, hidradenite supurativa, queloide) e se a nova `/blog/` passou a receber cliques de busca.
- [ ] Unha encravada inflamada (`/blog/unha-encravada-inflamada/`, publicada em 08/12 com ilustrações da microporagem e do algodão; indexação pedida por ele em 08/12). Em janeiro, conferir no Search Console os termos "pomada para unha encravada" (5.400/mês) e "unha encravada inflamada" (4.400/mês) e se o artigo antigo perdeu posição.
- Search Console: todas as páginas publicadas estão indexadas (informado por ele em 08/12). Doctoralia: "Medicina Estética" retirada do perfil (informado por ele em 08/12).

### Doctoralia
- [ ] Pôr alexandreokubo.com.br como site do perfil. Em 2026-10-30 o perfil só linkava a Prime.

### Site da Prime
Tudo o que é da Prime (site primedermatologia.com, perfil do Google da clínica, domínios, DNS, Search Console) está no `PENDENCIAS.md` do repositório `alyuok/clinicaprime`.
O site novo está no ar desde 09/11/2026 e substituiu o WordPress; a Fase 0 da auditoria (CFM) se resolveu com a troca.

### Google Ads e GA4
- GA4 conferido em 23/11 (relatório do Chrome): dimensão "Origem do clique" (`origem`) criada; `contato_whatsapp`, `contato_doctoralia` e `contato_telefone` marcados como eventos principais; anotação de 21/11 criada (texto encurtado, limite de 150 caracteres); `clique_interno` com `origem` e `proteina_calculo` vistos no Tempo real. Vínculo com o Google Ads já existia desde 07/11, sem eventos importados.
- Publicidade personalizada desativada no vínculo GA4 e Google Ads em 23/11 (15:05; vínculo continua ativo). Indicadores do Google desativados.
- [ ] GA4 (opcional): testar o aviso de cookies e o botão "Aceitar" numa janela anônima (no teste de 23/11 o consentimento já estava salvo).
- [ ] GA4: os eventos da calculadora (`proteina_calculo`, `proteina_alimento`, `proteina_rotulo`, `proteina_pdf`, `proteina_triagem_bloqueio`) aparecem sozinhos; não marcar como principais nem importar no Ads (são uso da ferramenta, não agendamento).
- [ ] Google Ads: nada a criar nem mudar nas conversões (mesmos rótulos). Na análise de 02/12, ler a conversão Clique Doctoralia levando em conta a mudança de 21/11.
- [ ] Google Ads (opcional): extensão de frase de destaque "Teleconsulta e segunda opinião" e, se houver sitelinks, conferir os textos: os endereços não mudaram, só os nomes do menu ("Como atendo", "Tratamentos").
- [ ] Google Ads: não usar público de quem usou a calculadora para remarketing (política do Google para saúde em anúncios personalizados).

### Google Ads: correções da auditoria de 07/11 (`Prime Dermato`, 138-068-5039)
- Acesso de terceiros à conta: a agência continua com acesso e só altera campanhas com autorização dele (informado em 08/12). Antes de cada análise, ler o Histórico de alterações para separar o que foi feito por ela.

### Redes
- [ ] Carrosséis do Instagram (estilo tweet, aprovados em 02/12): 3 prontos (queda de cabelo, melasma, micose de unha), gerador em `scripts/carrossel/`. Antes de postar, conferir se o link da bio do Instagram leva a alexandreokubo.com.br, porque o último slide e as legendas mandam o leitor para lá.
- [ ] Usar a mesma bio em todos os canais: "Dr. Alexandre Okubo · Dermatologista · CRM-SP 90.743 · RQE 30.051 · alexandreokubo.com.br".
- [ ] TikTok, por volta de 23/11/2026, nesta ordem:
  1. Renomear a conta antiga e vazia (@alexandreokubodermato).
  2. Na mesma sessão, renomear a principal para @alexandreokubodermato.
  3. Avisar o Claude, para atualizar `site.ts`.

### Cadastros
- [ ] Doctoralia: corrigir "Consulta Dermatologia: a partir de R$ 0" (parece erro de cadastro; visto em 2026-10-28).
- [ ] Avaliações no Google do perfil pessoal dele no endereço da Clínica Portugal ("Dr. Alexandre Okubo Dermatologista", Santo André): 40 em 14/11 e 59 em 30/11, nota 4,9 (19 em 16 dias, cerca de 1,2 por dia). Perfil: https://maps.app.goo.gl/eBLbLwwCppLfJYAk8 (o mesmo cid já em site.ts), link de avaliação https://g.page/r/CcPGJf_S_L3wEAI/review. Nova medição em 18/12 (lembrete agendado). As avaliações da Prime estão no `PENDENCIAS.md` do clinicaprime.
- Perfil pessoal do Dr. Alexandre no endereço da Prime: cancelado em 09/11 (dois perfis no mesmo endereço disputam a mesma vaga no Maps). Não recriar.
  O perfil do Google da Prime (avaliações, categorias, telefone) está no `PENDENCIAS.md` do clinicaprime.

### Site (auditoria de 29/10)
- [ ] Foto da equipe: a do grupo enviada em 29/10 não pode ser usada (Carla Okubo aparece, com a mão no ombro dele). Se quiser foto da equipe no site, tirar outra só com ele e as funcionárias.
- [ ] Para completar as páginas das unidades: horários, metrô e estacionamento, acessibilidade, convênios da Clínica Portugal e regras de cancelamento.

## Do lado do Claude (próximas sessões)

### Regras permanentes
- **Foco em SEO e GEO (regra fixa, muito importante, pedido dele em 10/11):** todo artigo e página existe para ser encontrado no Google e citado por ferramentas de IA. Qualquer texto novo ou revisão de linguagem preserva isso: H1 e title com o termo que as pessoas buscam (e o local, quando couber); `answer` direto no topo; subtítulos no formato das perguntas reais; nome popular ao lado do termo técnico; links internos com âncora descritiva; números com fonte. Nunca trocar um termo buscado por sinônimo só para evitar repetição, nem cortar a resposta direta para deixar o texto mais "literário". Também no `CLAUDE.md`.
- Ao terminar qualquer artigo ou página, rodar um agente separado para revisar a linguagem com `docs/glossario-cliches-ia.md` (não aparentar IA) antes de mandar a prévia. Pedido dele em 09/11; também no `CLAUDE.md`.

### Auditoria de 29/10 (publicada em 29/10)
Medição no ar depois da publicação: home no celular com desempenho 91 (era 60), CLS 0,001 (era 0,338) e acessibilidade 100 em todas as páginas medidas.

### Aguardando decisão dele
- [ ] Cisto sebáceo revisado em 18/11 (seção de pomada e cisto inflamado, subtítulos em pergunta; reindexação pedida). No fim de dezembro, conferir no Search Console a posição de `/blog/cisto-sebaceo/` e `/retirada-de-cisto-sebaceo/` (eram 46 e 34) e a busca "pomada para cisto sebáceo inflamado".
- [ ] Câncer de pele (`/blog/cancer-de-pele/`, Dezembro Laranja): falta ele linkar o artigo no post do Instagram do início de dezembro.
- [ ] Ceratose actínica (`/blog/ceratose-actinica/`, publicada em 27/11). Termo principal "ceratose actínica" (22.200 buscas por mês no Brasil, contra 8.100 de "queratose actínica"): conferir no Search Console em janeiro. Ainda sem resposta dele: semanas de uso do imiquimode e intervalo de reavaliação depois do primeiro mês (o texto não traz número).
- [ ] Acne na mulher adulta (`/blog/acne-na-mulher-adulta/`, publicada em 27/11). O OpenSEO não devolveu volume de busca para os termos (só dificuldade, de 13 a 54); conferir no Search Console em janeiro. Ainda sem resposta dele: quais exames hormonais específicos pede e se pede contracepção durante a isotretinoína (o texto não cita).
- [ ] Próximos temas (proposta de 01/12/2026, volumes de busca mensais no Brasil pelo OpenSEO, todos com concorrência baixa). Ordem por volume e chance de virar consulta ou procedimento; foliculite escolhida e publicada em 08/12 (`/blog/foliculite/`, primeiro link do "Leia também" da dermatologia clínica, agora com 14 links). Hidradenite supurativa publicada em 10/12 (`/blog/hidradenite-supurativa/`, no "Leia também" da dermatologia clínica, agora com 15 links). Queloide publicado em 10/12 (`/blog/queloide/`, primeiro link do "Leia também" da cirurgia dermatológica). Próximo da fila: alopecia areata.
  1. Foliculite: 165.000. Recorrente; liga com depilação a laser (Prime) no pelo encravado.
  2. Hidradenite supurativa: 110.000. Crônica, acompanhamento com especialista. Perguntar se usa biológico.
  3. Queloide: 74.000. Procedimento no consultório (infiltração); liga com cirurgia e cicatrizes.
  4. Alopecia areata: 40.500. Já confirmado: inibidores de JAK nos casos extensos. Liga com queda de cabelo e tricoscopia (Prime).
  5. Hiperidrose (suor excessivo): 33.100. Já confirmado: toxina em axilas, mãos e pés. Hoje é só seção do artigo de toxina; artigo próprio disputa o termo.
  Segunda fila: molusco contagioso 110.000 (se atende criança e faz curetagem), queratose pilar 60.500, estrias 49.500 (lasers da Prime), pano branco/pitiríase versicolor 40.500 cada, líquen plano 33.100.
  Fora: herpes labial (201.000), escabiose e impetigo (135.000 cada) e sarna (74.000), muita visita e pouca consulta; dermatite seborreica (110.000) já está no artigo de dermatite, conferir no Search Console se ele aparece para o termo antes de escrever outro; vitiligo sem volume no OpenSEO.
- [ ] Repetir a medição de `docs/medicao-2026-10-30.md` em janeiro de 2027, com os mesmos termos e pontos.
- [ ] Campanhas "Micose de unha - Pesquisa" e "Unha encravada - Pesquisa" ativas desde 10/11 (R$ 20/dia cada, Maximizar cliques, CPC máx. R$ 6; relatório de 10/11).
  Força do anúncio e política conferidas em 25/11: Micose "Ruim" (R$ 130 com 1 conversão), "Laser" "Bom", Unha "Ruim"; todos aprovados. Tirar a fixação dos títulos 1 e 2 só se ele escrever "pode tirar a fixação".
  Custo por conversão de 08 a 24/11: Micose R$ 103,39 (3 conversões), Unha R$ 74,21 (4) e Cisto R$ 54,70. A Micose passou do gatilho de R$ 50: decidir em 02/12 se concentra no grupo "Laser".
  Os recursos de mensagem de WhatsApp que o Google anexou às duas campanhas ficaram pausados. Idioma não configurável na interface atual. Em 25/11, a Micose tinha uma mensagem ativa, criada pelo anunciante em 18/11 ("Gostaria de obter mais informações sobre a consulta para micose de unha…"): criada por uma sessão anterior; deixar como está (decisão dele, 25/11).
- [ ] Conversões principais (resultado de 11/11, `docs/prompt-conversoes-secundarias-2026-11-11.md`): as ações criadas pelo Google (perfil da empresa, campanhas inteligentes, "Clicks to call") não podem ser reclassificadas ("criada pelo Google Ads e não pode ser editada").
  Corrigido o que importa: as campanhas de consultas e cisto passaram a usar as metas padrão da conta, e as metas padrão filtram por origem (Contato: só Site; Lead telefônico: só chamadas de anúncios).
  De 04 a 10/11, a coluna Conversões só contou WhatsApp, Doctoralia e telefone. Falta conferir, em Metas > Resumo, se só "Contato" e "Lead telefônico" estão como metas padrão da conta (Rotas, Engajamento, Página, Agendamento e Formulário fora).
  Na exportação de 21/11, segmentar por "Ação de conversão" mesmo assim.

### Depois que ele enviar a informação
- [ ] Atualizar o TikTok em `site.ts` (`sameAs` e `social`), quando ele confirmar a troca.
- URL da Doctoralia em `site.ts` (`primaryUrl` e `sameAs`) trocada em 30/11 para `https://www.doctoralia.com.br/perfil/alexandre-okubo`, sem "especialista-em-medicina-estetica".

### Google Ads: negativas aplicadas em 18/11 (autorizadas por ele)
- Em 10 a 16/11, 72% do gasto visível de micose foi em busca de remédio ou tratamento caseiro, sem conversão (R$ 74,45 por conversão). Se continuar acima de R$ 50 por conversão em 2 semanas, avaliar concentrar a campanha no laser Lunula.
- Unha encravada: a única conversão visível veio de "o que fazer para aliviar a dor"; não negativar "o que fazer", dor, pus, inflamada. Reavaliar "remédio", "antibiótico" e "anti-inflamatório" em 21/11.
- Conversões (18/11): Clique WhatsApp, Doctoralia e telefone funcionam (telefone registrou em 17/11). O "Requer atenção" é só a sugestão de conversões otimizadas com código na página, que não se aplica (o site não tem formulário com e-mail ou telefone). "Lead WhatsApp" e "agendamento" estão com configuração incorreta; em 25/11 nenhuma campanha usava (secundárias, último sinal em 15/02/2023). Remover só com o OK dele. Cisto e Marcação de consultas com aviso "Não há palavras-chave relevantes suficientes".

### Google Ads: Marcação de consultas (análise de 18/11)
- 10 a 16/11: R$ 749 em 7 dias (cerca de R$ 107/dia, contra R$ 16,49/dia na linha de base), 20 conversões, R$ 37,46 por conversão. "consulta com dermatologista": R$ 237 por 1 conversão. Melhores: [dermatologista], "clinica dermatologica sp", "medico de pele" (baixa qualidade), "dermatologista consulta", "dermatologista em sao paulo".
- Palavra-chave "dr alexandre okubo" pausada em 18/11 (ele rodou o prompt).
- Aplicadas em 18/11 (56 negativas no total): dr, dra, doutora, itaquaquecetuba, mairinque, carapicuíba, carapicuiba, jundiaí, jundiai, posto de saúde, posto de saude, ubs. Orçamento caiu de R$ 110 para R$ 30/dia em 13/11 (explica o gasto alto de 10 a 16/11).
- [ ] Teste de 2 semanas aplicado em 18/11 (reavaliar por volta de 02/12): reativada "melhores dermatologistas sp"; acrescentar "melhores dermatologistas" e "dermatologista particular" (frase). Volumes OpenSEO (Brasil): 170, 90 e 320 buscas/mês. Anúncios seguem sem superlativo.
- [ ] Micose de unha (18/11): grupo "Laser" criado (anúncio qualificado, força "Bom" em 25/11; negativas: 78). Avaliar em 02/12: (anúncio sem superlativo, destino /micose-de-unha/, palavras de frase: tratamento a laser para micose de unha, laser para micose de unha, laser micose unha, lunula laser, laser lunula) e negativas "caneta" e "dispositivo". Volumes OpenSEO (Brasil): tratamento a laser 90/mês, lunula laser 30/mês. Artigo de micose ganhou a seção "Qual o melhor tratamento para micose de unha?" (110 + 70 buscas/mês).
- [ ] Termos, orçamento e histórico lidos pelo Chrome em 25/11, sem CSV. "consulta com dermatologista": 131 cliques, R$ 365 e 2 conversões (R$ 182 por conversão; antes R$ 237; última semana R$ 47,72 por 1 conversão). Decidir sobre ela e sobre as negativas convênio, plano de saúde, hospital, residência, curso, vaga, emprego e salário (hospital e posto de saúde somaram 6 cliques e R$ 16,73).

### Google Ads: análise de 25/11/2026 (período 08/11 a 24/11)
Feita em 25/11 (período 08/11 a 24/11), lida direto no Google Ads pelo Chrome. A linha de base abaixo serve para a próxima comparação (02/12).
A linha de base é a semana de 31/10 a 06/11, a primeira com as conversões novas do site medindo. Compare taxas e médias por dia, porque os períodos têm tamanhos diferentes.
A força do anúncio não entra na comparação. Ela caiu de "Excelente" para "Médio" com a correção do CFM, e isso já era esperado.

| Métrica (31/10 a 06/11) | Marcação de consultas | Cisto sebáceo |
|---|---|---|
| Impressões | 404 (58/dia) | 480 (69/dia) |
| Cliques | 26 (3,7/dia) | 60 (8,6/dia) |
| Taxa de cliques (CTR) | 6,44% | 12,50% |
| CPC médio | R$ 4,44 | R$ 3,00 |
| Custo | R$ 115,42 (R$ 16,49/dia) | R$ 180,29 (R$ 25,76/dia) |
| Conversões | 4 (3 WhatsApp, 1 Doctoralia) | 7 (5 WhatsApp, 2 Doctoralia) |
| Taxa de conversão | 15,4% | 11,7% |
| Custo por conversão | R$ 28,86 | R$ 25,76 |

Resultado em 25/11 (período 08/11 a 24/11, lido pelo Chrome; prompt em `docs/prompt-analise-google-ads-2026-11-25.md`). Conversão = clique em botão (WhatsApp, Doctoralia, telefone), não consulta marcada. O Google oculta 56% dos cliques nos termos de pesquisa: os termos visíveis cobrem de 23% a 55% do gasto, conforme a campanha, e os percentuais de termos valem só para essa parte.
- **Marcação:** o orçamento caiu de R$ 110 para R$ 50 e R$ 30 em 13/11. Antes do corte (08 a 12/11): R$ 210/dia e R$ 58,35 por conversão. Depois (13 a 24/11): R$ 32,90/dia, CPC R$ 2,11, taxa de conversão 10,7% e R$ 19,74 por conversão (última semana: R$ 18,89). A taxa da linha de base (15,4%) não serve de comparação: eram 4 conversões. Parcela de impressões 11,85%, perdida por orçamento 32,2% e por classificação 55,9%.
  Fora do alvo: 76 cliques e R$ 220,19 (nomes de outros médicos e clínicas: 50 cliques, R$ 145,73; cidades distantes: 20 cliques, R$ 57,73; hospital e posto de saúde: 6 cliques, R$ 16,73). Pirituba converteu (2,33): não negativar.
- **Cisto:** R$ 54,70 por conversão (base R$ 25,76), 8 conversões em 17 dias, CTR 10,49%. Na última semana, R$ 89,76 com cerca de 2 conversões. Amostra pequena, e o "Clique Doctoralia" mudou em 21/11: esperar 02/12. Termos informacionais: 22% dos cliques (antes 25%); nenhum termo visível converteu.
- **Micose:** R$ 103,39 por conversão (3 conversões), acima do gatilho de R$ 50. Anúncio principal "Ruim" (R$ 130 com 1 conversão). Remédio e tratamento caseiro: 44% do gasto visível (antes 72%). Grupo "Laser": 10 cliques, R$ 13,77, 0 conversões, força "Bom".
- **Unha:** R$ 74,21 por conversão (4 conversões); anúncio "Ruim". "o que fazer para aliviar a dor" ainda converte; "remédio": 11 cliques e R$ 21,55 sem conversão. Uma conversão veio de busca pelo nome de uma podóloga concorrente.
- **Conversões:** "Clique telefone" saiu de "Inativo" (13 conversões; aviso "Requer atenção"); Call clicks from ads: 0. Metas padrão: Contato e Lead telefônico ("Download" e "Outro" também estão marcados, sem ação principal). "Lead WhatsApp" e "agendamento": configuração incorreta, secundárias, nenhuma campanha usa. "Requer atenção" continua (conversão otimizada com código na página, que não se aplica).
- **Anúncios:** todos aprovados. Marcação com os dois anúncios "Excelente" (ninguém os editou desde 17/11). Sem marca de medicamento, superlativo, preço nem promessa. Nome da empresa "Dr. Alexandre Okubo" reprovado na Marcação (irrelevância do nome). Sitelinks limitados: "Preenchimento e lasers" (medicamentos restritos) e "Dermatologia Clínica" (requisitos legais); os demais, "Qualificada (limitada)" por Saúde na publicidade personalizada (esperado).
- **Executado em 25/11 (Chrome; prompt `docs/prompt-aplicar-negativas-google-ads-2026-11-25.md`):** negativas aplicadas e contagens conferidas: Marcação 56 para 109 (42 de nomes de médicos e clínicas, 11 de cidades), Unha 52 para 53 ("podóloga"), conta 252 para 306. Orçamento da Marcação NÃO mudou (o Chrome foi bloqueado pelo sistema de permissões): continua em R$ 30,00/dia.
- **Achados de 25/11:** o local da Marcação é a cidade de São Paulo inteira (não há raio de 15 km), com a opção "Presença"; as cidades fora do alvo vêm de buscas com o nome da cidade, não de "interesse". Ninguém editou os anúncios da Marcação desde 17/11 (as negativas e as imagens de "18/11" foram feitas na noite de 17/11): textos sem violação das regras, só a urgência de "Marque agora mesmo"; os dois anúncios "Excelente" não pedem ação. Imagens novas aprovadas (1200x1200 com 1.073 impressões de 17 a 25/11; 1200x628 sem impressões). GA4: vínculo com a conta 138-068-5039 criado em 07/11, publicidade personalizada "Desativada". "agendamento": último sinal da tag em 15/02/2023.
- **Dados de 25/11 para consulta (08/11 a 24/11, Marcação):**
  - Palavras-chave, todas de frase, salvo [dermatologista] e [dermatologista perto de mim] (exatas). Maior custo: "consulta com dermatologista" (131 cliques, R$ 365,03), "dermatologista consulta" (100, R$ 285,09), "consulta dermatologia" (69, R$ 214,66), "medico de pele" (64, R$ 169,96), "dermatologista em sao paulo" (56, R$ 141,20). Pausadas: "dr alexandre okubo" (5 cliques, R$ 12,67), "dr consulta dermatologista", "dermatologista dr consulta".
  - Anúncios (grupo Termos Focados): 14 títulos e 3 descrições em comum; um tem "Dermatologista perto de mim", o outro "Ligue Agora". Textos aprovados pelas regras do CFM.
  - Histórico (tudo por alyuok@gmail.com): 17/11, 22:09 a 22:39, negativas (Unha +24, Micose +44, Cisto -2, Marcação +12), "dr alexandre okubo" pausada, imagens novas; 18/11, 05:09 a 06:00, grupo "Laser" da Micose, WhatsApp ativo da Micose (05:55), duas imagens antigas removidas da Marcação.
  - Sitelinks da Marcação: "Dermatologia Clínica" (limitado, Requisitos legais) e "Dermatologia Estética" (limitado, medicamentos restritos e mais 1; suspeita: "Preenchimento"). Limitados por "Saúde na publicidade personalizada", o que é esperado: "Sobre o Dr. Okubo", "Cirurgia Dermatológica", "Micose de Unha", "Unha Encravada" e os de Micose, Unha e Cisto, menos "Entenda a unha encravada", aprovado.
  - "agendamento" (e não "Lead WhatsApp") é o que acusa "tag sem sinal nos últimos 7 dias" (último sinal em 15/02/2023).
  - Não conferido: URLs finais dos sitelinks, editor do anúncio e biblioteca de recursos (A5b e A5c), e o "e mais 1" das reprovações (o prompt de sitelinks cobre as mensagens e as URLs).
- **Erro meu no prompt de 25/11:** mandei negativar Perus, Guaianases e "são miguel" e, na mesma frase, não negativar bairros da capital. São bairros da capital, longe da clínica (4 cliques e R$ 11 sem conversão no período). Ficaram aplicadas; reavaliar em 02/12, junto com a teleconsulta, e remover se o Dr. Alexandre preferir a regra.
- [ ] Ele mudar o orçamento da Marcação de R$ 30,00 para R$ 40,00 (autorizado em 25/11; Campanhas, clicar em "R$ 30,00/dia", 40,00, Salvar). Anotar a data e a hora e reavaliar 7 dias depois (custo por conversão, hoje R$ 19,74, e gasto por dia).
- [ ] Nome da empresa "Dr. Alexandre Okubo" reprovado: depende da mensagem completa (o "e mais 1" ainda não se leu). Texto alternativo ("Okubo Dermatologia", 18 caracteres) só com o OK dele.
- [ ] Nomes que converteram e não foram negativados: "clínica marina hayashida dermatologia" e "rafael rezende rocha de oliveira" (1 clique cada). Deixar como estão, salvo se ele disser que são colegas da Prime.
- [ ] Ideia, precisa do OK dele: perguntar à recepção quantas consultas vieram do Google Ads, já que a conversão é clique em botão.
- Análise de 09/12 (período 25/11 a 08/12, 14 dias, lida pelo Chrome com o prompt `docs/prompt-analise-google-ads-2026-12-08.md`). Custo por conversão: Marcação R$ 83,25 (5 conv.; última semana R$ 70,92), Cisto R$ 34,00 (10; última semana R$ 20,38), Micose R$ 54,17 (5; grupo principal R$ 48,58, Laser 21 cliques e 0 conv.), Unha encravada 0 conversões com R$ 283,83. Orçamento da Marcação continua R$ 30. Alterações desde 25/11: só alyuok. Termos visíveis: 46% dos cliques.
  **Clique Doctoralia caiu de 1,08 para 0,17 por dia depois de 21/11: não é quebra de medição.** Conferido no site em 09/12: o clique em Doctoralia dentro da janela "Agendar" dispara a conversão (AW-1066674224/AEreCKbi…) e a página /unha-encravada/ também. Até 21/11 o botão "Agendar" do cabeçalho ia direto para a Doctoralia (commit 7cb9f62) e cada clique contava conversão; desde 21/11 (commit 473b742) ele abre a escolha de unidade. As conversões antes de 21/11 estavam infladas, e a linha de base de R$ 19,74 da Marcação não serve mais. Nova linha de base: a partir de 21/11.
- Decisões de 09/12 aplicadas pelo Chrome (Partes A a F de `docs/prompt-aplicar-google-ads-2026-12-09.md`): Unha encravada pausada; negativas; snippet trocado; sitelinks com os textos de 25/11; Download e Outro desmarcados; fixação dos títulos solta nos anúncios de Micose e Unha (força passou de "Ruim" para "Médio" no editor). Micose como está; Marcação a R$ 40: esperar. Reavaliar em 22/12, com a base a partir de 21/11.
- CRM nos anúncios (conferido pelo Chrome em 09/12): Micose e Unha têm a descrição com CRM-SP 90.743 e RQE 30.051 fixada na posição 1 (força "Bom" nos dois); Marcação, a mesma descrição fixada nos dois anúncios.
- Cisto: descrição com CRM-SP 90.743 e RQE 30.051 fixada na posição 1 em 09/12 (título "Retirada de Cisto Sebáceo" segue fixado na posição 1); sem reprovação. Os quatro anúncios ativos e o da Unha (pausada) agora mostram sempre o CRM e o RQE. Na análise de 22/12, conferir a força do anúncio do Cisto (era "Médio") e se o custo por conversão mudou.

### Revisão de linguagem por agentes (10/11)
Itens 1 a 19 publicados em 10/11 (CFM, padrões de IA, H1 descritivos, seções "Nem todo" e "Quando procurar", botões, psoríase nas unhas reescrita).
- [ ] Ele validar o conteúdo médico novo das seções "Nem todo" (unha encravada, acne, alimentação, canetas, queda de cabelo) e a frase da Clínica Portugal na página de micose ("consulta e tratamento com remédio").
- [ ] Apagar no GitHub o branch `claude/zealous-cannon-zhcrnu-revisao`, criado por engano em 10/11 (a sessão não tem permissão para apagar).

### Blog e política editorial (publicados em 10/12)
- `/blog/` refeita: H1 "Blog de dermatologia: pele, cabelos e unhas", busca no navegador (sem acento), filtros por tema (Doenças da pele, Câncer de pele e pintas, Lesões e pequenas cirurgias, Estética e procedimentos, Cabelos, Unhas, Estilo de vida; mapa por slug em `src/pages/blog/index.astro`, o campo `category` dos artigos não mudou), 4 guias em destaque (câncer de pele, melasma, queda de cabelo, micose de unha; escolha dele), cartões em grade com data de revisão e tempo de leitura, faixa de agendamento e bloco do autor. Wireframe externo avaliado em 10/12: ficaram de fora capas, paginação, "mais lidos" e as cores verde e laranja (não são as do site).
- Artigo novo entra no tema certo: se for de Pele e não for "doença", acrescentar o slug em `POR_SLUG` de `src/pages/blog/index.astro`.
- `/politica-editorial/` nova: quem escreve, fontes (PubMed, DOI, números conferidos, preprints só como exceção, INCA), evidência x prática, revisão, regras do CFM e uso de ferramentas de IA (frase aprovada por ele em 10/12).
- "Membro titular da SBD" (confirmado em 10/12) no rodapé, na página Sobre e no bloco do autor.

### Manutenção
- O "Leia também" da dermatologia clínica voltou a crescer: 15 links em 10/12 (foliculite e hidradenite entraram sem sair nenhum). A cirurgia dermatológica ganhou queloide e unha encravada inflamada. Rever as duas listas com dados do Search Console no fim de dezembro e cortar o que não traz visita.
  A escolha deve seguir os dados do Search Console, que ele vai enviar.
- [ ] Atualizar `LAST_REVIEWED` em `site.ts` sempre que ele revisar o conteúdo institucional.

### Análise do Reversa (09/12)
Relatório só no Mac dele, fora do git: `_reversa_sdd/confidence-report.md` (achados P-xx).
- 09/12: publicado. O Analytics só mede em alexandreokubo.com.br. A prévia, os `*.pages.dev` e o `npm run dev` não carregam o gtag.js nem enviam eventos ou conversões ao Google Ads (P-01). Testado na prévia em 09/12.
- [ ] Ele: conferir no Google Ads se há conversões antigas vindas de `pages.dev` (conversões segmentadas por URL da página) e desconsiderá-las na análise.
- [ ] Recuperar o segundo lote de carrosséis (toxina botulínica, olheiras, rosácea), que está só na branch `claude/pendencias-md-8xddfz` (02/12), ou confirmar que foi abandonado (P-04). Conferir também `kind-galileo-q5dtdq`, `dazzling-faraday-hjcpu6`, `sharp-mendel-xfbt6n` e `youthful-tesla-ffkfic`, que têm commits fora da `main`.
- [ ] Uma entidade só para a Prime: usar aqui o `@id` do clinicaprime (`https://primedermatologia.com/#clinica`) no lugar de `/onde-atendo/prime-dermatologia/#clinic` (P-02). O tipo do Dr. Alexandre (`Physician` no clinicaprime, `Person` aqui) é corrigido no clinicaprime (P-03).
- [ ] `npm run check` no build da Cloudflare; ele confirma o comando no painel (P-07).
- [ ] Encurtar os titles e as descrições mais longos, com o termo buscado no começo (P-06). É texto, então precisa do aprovado dele. Os maiores: suplemento para cabelo e unha (124), toxina botulínica (116, descrição com 288), vacina herpes-zóster (114).
- [ ] Página 404 sem canonical e com `noindex` (P-08). Validar o modelo do artigo no `content.config.ts` (P-09).
- [ ] Apagar as branches antigas do GitHub (25; 20 sem nada fora da `main`), só com a confirmação dele (P-05).
- [ ] Linha na seção Medição do `CLAUDE.md` sobre a trava de domínio do Analytics (o arquivo está fora da liberação do Reversa).
