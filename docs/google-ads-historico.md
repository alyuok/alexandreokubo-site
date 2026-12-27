# Google Ads e GA4: histórico (conta "Prime Dermato")

Registro do que já foi analisado, decidido e aplicado. Tirado do `PENDENCIAS.md` em 11/12/2026, sem mudar o texto (só as caixas de seleção).
Não é lista de tarefas: o que continua aberto foi copiado para o `PENDENCIAS.md`. Os prompts de cada passo estão em `docs/prompt-*.md`.
**Leia antes:** as conversões de antes de 21/11 estão infladas (ver a análise de 09/12, no fim). As linhas de base de 31/10 a 06/11 e de 25/11 não servem mais para custo por conversão.

## GA4 (23/11)
- GA4 conferido em 23/11 (relatório do Chrome): dimensão "Origem do clique" (`origem`) criada; `contato_whatsapp`, `contato_doctoralia` e `contato_telefone` marcados como eventos principais; anotação de 21/11 criada (texto encurtado, limite de 150 caracteres); `clique_interno` com `origem` e `proteina_calculo` vistos no Tempo real. Vínculo com o Google Ads já existia desde 07/11, sem eventos importados.
- Publicidade personalizada desativada no vínculo GA4 e Google Ads em 23/11 (15:05; vínculo continua ativo). Indicadores do Google desativados.

## Campanhas "Micose de unha" e "Unha encravada" (10/11 a 25/11)
- Campanhas "Micose de unha - Pesquisa" e "Unha encravada - Pesquisa" ativas desde 10/11 (R$ 20/dia cada, Maximizar cliques, CPC máx. R$ 6; relatório de 10/11).
  Força do anúncio e política conferidas em 25/11: Micose "Ruim" (R$ 130 com 1 conversão), "Laser" "Bom", Unha "Ruim"; todos aprovados. Tirar a fixação dos títulos 1 e 2 só se ele escrever "pode tirar a fixação".
  Custo por conversão de 08 a 24/11: Micose R$ 103,39 (3 conversões), Unha R$ 74,21 (4) e Cisto R$ 54,70. A Micose passou do gatilho de R$ 50: decidir em 02/12 se concentra no grupo "Laser".
  Os recursos de mensagem de WhatsApp que o Google anexou às duas campanhas ficaram pausados. Idioma não configurável na interface atual. Em 25/11, a Micose tinha uma mensagem ativa, criada pelo anunciante em 18/11 ("Gostaria de obter mais informações sobre a consulta para micose de unha…"): criada por uma sessão anterior; deixar como está (decisão dele, 25/11).

## Conversões principais (11/11)
- Conversões principais (resultado de 11/11, `docs/prompt-conversoes-secundarias-2026-11-11.md`): as ações criadas pelo Google (perfil da empresa, campanhas inteligentes, "Clicks to call") não podem ser reclassificadas ("criada pelo Google Ads e não pode ser editada").
  Corrigido o que importa: as campanhas de consultas e cisto passaram a usar as metas padrão da conta, e as metas padrão filtram por origem (Contato: só Site; Lead telefônico: só chamadas de anúncios).
  De 04 a 10/11, a coluna Conversões só contou WhatsApp, Doctoralia e telefone. Falta conferir, em Metas > Resumo, se só "Contato" e "Lead telefônico" estão como metas padrão da conta (Rotas, Engajamento, Página, Agendamento e Formulário fora).
  Na exportação de 21/11, segmentar por "Ação de conversão" mesmo assim.

## Negativas aplicadas em 18/11 (autorizadas por ele)
- Em 10 a 16/11, 72% do gasto visível de micose foi em busca de remédio ou tratamento caseiro, sem conversão (R$ 74,45 por conversão). Se continuar acima de R$ 50 por conversão em 2 semanas, avaliar concentrar a campanha no laser Lunula.
- Unha encravada: a única conversão visível veio de "o que fazer para aliviar a dor"; não negativar "o que fazer", dor, pus, inflamada. Reavaliar "remédio", "antibiótico" e "anti-inflamatório" em 21/11.
- Conversões (18/11): Clique WhatsApp, Doctoralia e telefone funcionam (telefone registrou em 17/11). O "Requer atenção" é só a sugestão de conversões otimizadas com código na página, que não se aplica (o site não tem formulário com e-mail ou telefone). "Lead WhatsApp" e "agendamento" estão com configuração incorreta; em 25/11 nenhuma campanha usava (secundárias, último sinal em 15/02/2023). Remover só com o OK dele. Cisto e Marcação de consultas com aviso "Não há palavras-chave relevantes suficientes".

## Marcação de consultas (análise de 18/11)
- 10 a 16/11: R$ 749 em 7 dias (cerca de R$ 107/dia, contra R$ 16,49/dia na linha de base), 20 conversões, R$ 37,46 por conversão. "consulta com dermatologista": R$ 237 por 1 conversão. Melhores: [dermatologista], "clinica dermatologica sp", "medico de pele" (baixa qualidade), "dermatologista consulta", "dermatologista em sao paulo".
- Palavra-chave "dr alexandre okubo" pausada em 18/11 (ele rodou o prompt).
- Aplicadas em 18/11 (56 negativas no total): dr, dra, doutora, itaquaquecetuba, mairinque, carapicuíba, carapicuiba, jundiaí, jundiai, posto de saúde, posto de saude, ubs. Orçamento caiu de R$ 110 para R$ 30/dia em 13/11 (explica o gasto alto de 10 a 16/11).
- Teste de 2 semanas aplicado em 18/11 (reavaliar por volta de 02/12): reativada "melhores dermatologistas sp"; acrescentar "melhores dermatologistas" e "dermatologista particular" (frase). Volumes OpenSEO (Brasil): 170, 90 e 320 buscas/mês. Anúncios seguem sem superlativo.
- Micose de unha (18/11): grupo "Laser" criado (anúncio qualificado, força "Bom" em 25/11; negativas: 78). Avaliar em 02/12: (anúncio sem superlativo, destino /micose-de-unha/, palavras de frase: tratamento a laser para micose de unha, laser para micose de unha, laser micose unha, lunula laser, laser lunula) e negativas "caneta" e "dispositivo". Volumes OpenSEO (Brasil): tratamento a laser 90/mês, lunula laser 30/mês. Artigo de micose ganhou a seção "Qual o melhor tratamento para micose de unha?" (110 + 70 buscas/mês).
- Termos, orçamento e histórico lidos pelo Chrome em 25/11, sem CSV. "consulta com dermatologista": 131 cliques, R$ 365 e 2 conversões (R$ 182 por conversão; antes R$ 237; última semana R$ 47,72 por 1 conversão). Decidir sobre ela e sobre as negativas convênio, plano de saúde, hospital, residência, curso, vaga, emprego e salário (hospital e posto de saúde somaram 6 cliques e R$ 16,73).

## Análise de 25/11/2026 (período 08/11 a 24/11)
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
- Ele mudar o orçamento da Marcação de R$ 30,00 para R$ 40,00 (autorizado em 25/11; Campanhas, clicar em "R$ 30,00/dia", 40,00, Salvar). Anotar a data e a hora e reavaliar 7 dias depois (custo por conversão, hoje R$ 19,74, e gasto por dia).
- Nome da empresa "Dr. Alexandre Okubo" reprovado: depende da mensagem completa (o "e mais 1" ainda não se leu). Texto alternativo ("Okubo Dermatologia", 18 caracteres) só com o OK dele.
- Nomes que converteram e não foram negativados: "clínica marina hayashida dermatologia" e "rafael rezende rocha de oliveira" (1 clique cada). Deixar como estão, salvo se ele disser que são colegas da Prime.
- Ideia, precisa do OK dele: perguntar à recepção quantas consultas vieram do Google Ads, já que a conversão é clique em botão.

## Análise de 09/12 e decisões aplicadas
- Análise de 09/12 (período 25/11 a 08/12, 14 dias, lida pelo Chrome com o prompt `docs/prompt-analise-google-ads-2026-12-08.md`). Custo por conversão: Marcação R$ 83,25 (5 conv.; última semana R$ 70,92), Cisto R$ 34,00 (10; última semana R$ 20,38), Micose R$ 54,17 (5; grupo principal R$ 48,58, Laser 21 cliques e 0 conv.), Unha encravada 0 conversões com R$ 283,83. Orçamento da Marcação continua R$ 30. Alterações desde 25/11: só alyuok. Termos visíveis: 46% dos cliques.
  **Clique Doctoralia caiu de 1,08 para 0,17 por dia depois de 21/11: não é quebra de medição.** Conferido no site em 09/12: o clique em Doctoralia dentro da janela "Agendar" dispara a conversão (AW-1066674224/AEreCKbi…) e a página /unha-encravada/ também. Até 21/11 o botão "Agendar" do cabeçalho ia direto para a Doctoralia (commit 7cb9f62) e cada clique contava conversão; desde 21/11 (commit 473b742) ele abre a escolha de unidade. As conversões antes de 21/11 estavam infladas, e a linha de base de R$ 19,74 da Marcação não serve mais. Nova linha de base: a partir de 21/11.
- Decisões de 09/12 aplicadas pelo Chrome (Partes A a F de `docs/prompt-aplicar-google-ads-2026-12-09.md`): Unha encravada pausada; negativas; snippet trocado; sitelinks com os textos de 25/11; Download e Outro desmarcados; fixação dos títulos solta nos anúncios de Micose e Unha (força passou de "Ruim" para "Médio" no editor). Micose como está; Marcação a R$ 40: esperar. Reavaliar em 22/12, com a base a partir de 21/11.
- CRM nos anúncios (conferido pelo Chrome em 09/12): Micose e Unha têm a descrição com CRM-SP 90.743 e RQE 30.051 fixada na posição 1 (força "Bom" nos dois); Marcação, a mesma descrição fixada nos dois anúncios.
- Cisto: descrição com CRM-SP 90.743 e RQE 30.051 fixada na posição 1 em 09/12 (título "Retirada de Cisto Sebáceo" segue fixado na posição 1); sem reprovação. Os quatro anúncios ativos e o da Unha (pausada) agora mostram sempre o CRM e o RQE. Na análise de 22/12, conferir a força do anúncio do Cisto (era "Médio") e se o custo por conversão mudou.

## 26/12: aprovado em 14/12 aplicado pelo Chrome (prompt `docs/prompt-1-aplicar-google-ads-2026-12-26.md`)
- **Pausa das férias em 20/12, por alyuok@gmail.com:** Marcação 12:14:30 e Micose 12:14:13 (campanhas); Cisto 12:14:48 (só o grupo "Retirada de cisto": a campanha consta como ativa, mas não veicula). Unha encravada pausada desde 09/12, 07:20. Último dia completo de veiculação: 19/12. Volta em 04/01/2027.
- Orçamentos por dia: Marcação R$ 30,00; Cisto R$ 25,00; Micose R$ 20,00; Unha R$ 20,00 (pausada).
- Sem regra automatizada; aplicação automática de recomendações zerada. Outras 14 campanhas: 8 pausadas e 6 removidas.
- Marcação: 9 negativas novas (plano de saúde, residência, curso, vaga, emprego, salário e as grafias sem acento), de 112 para 121.
- Ações "Lead WhatsApp" e "agendamento" removidas (secundárias, sem uso). As três "Clique..." continuam principais; metas padrão Contato e Lead telefônico.
- Nome da empresa "Okubo Dermatologia" criado, em análise. O antigo, "Dr. Alexandre Okubo", foi pausado: reprovado por "Irrelevância do nome da empresa" e "Informações comerciais: destaque do nome". "Prime Dermatologia", criado pela IA do Google, está qualificado na mesma campanha. Anunciante verificado: Prime Medicina em Saúde LTDA.
- "dr", "dra" e "doutora" são negativas da Marcação por decisão dele (18/11), junto com a pausa da palavra-chave "dr alexandre okubo".

## Análise de 26/12 (21/11 a 19/12, 29 dias; prompt `docs/prompt-2-analise-google-ads-2026-12-26.md`)
Nova linha de base. Conversão = clique em botão.

| Campanha | Cliques | Custo | Conversões | Custo/conv. | 25/11 a 08/12 | 09 a 19/12 |
|---|---|---|---|---|---|---|
| Marcação | 428 | R$ 879,76 | 25 | R$ 35,19 | R$ 83,25 (5) | R$ 24,21 (14) |
| Cisto | 212 | R$ 722,45 | 21 | R$ 34,40 | R$ 34,00 (10) | R$ 30,23 (9) |
| Micose | 451 | R$ 573,18 | 7 | R$ 81,88 | R$ 54,17 (5) | R$ 221,76 (1) |

- Sem conversão de `pages.dev` nem `localhost` em todo o histórico (P-01 do Reversa resolvido). Nenhuma alteração de terceiros desde 09/12.
- Micose: grupo principal R$ 87,72 (415 cliques, 6 conversões); Laser R$ 46,88 (36 cliques, 1). Remédio, caseiro e "como tratar": 53% do gasto visível do principal, sem conversão.
- Cliques que foram para o blog: R$ 139,10 na Micose e R$ 129,74 no Cisto, sem conversão registrada no blog (o relatório não mostra quem converteu depois em outra página).
- Marcação: "consulta com dermatologista" 219 cliques, R$ 454,71, 8 conversões (R$ 56,84); "medico de pele" R$ 18,54 (7), índice de qualidade 1; "dermatologista consulta" 57 cliques e 1 conversão. 69% das impressões perdidas por classificação; página de destino "Abaixo da média" em todas as palavras com nota.
- Página `/onde-atendo/prime-dermatologia/` (destino da Marcação) conferida em 26/12: 134 palavras, H1 "Prime Dermatologia e Saúde Emocional", sem falar da consulta em detalhe. É a página com mais conversões (53 em todo o histórico).
- Cisto: "cisto sebáceo inflamado" 38 cliques, R$ 126,07, 0 conversões. Força do anúncio "Médio".
- Recursos automáticos: 11 tipos ligados na conta; a IA criou só o nome "Prime Dermatologia" e um logotipo.
- As três campanhas usam Maximizar cliques.
- Propostas em `docs/prompt-4-ajustes-antes-de-reativar-2026-12-26.md`, aguardando ele.

## 27/12: página nova da Marcação e prompt 4
- `/onde-atendo/prime-dermatologia/` publicada em 27/12 com cerca de 800 palavras, título principal "Dermatologista na Vila Clementino, São Paulo" e perguntas frequentes. Indexação pedida por ele. Comparar os resultados da Marcação antes e depois desta data.
- Prompt 4 aplicado pelo Chrome, relatório recebido em 27/12. Nenhuma campanha ou grupo ativado. Sem orçamento compartilhado na conta.
  - **Micose:** grupo principal "Micose de unha" pausado; "Laser" ativo na campanha pausada; orçamento de R$ 20,00 para R$ 5,00; sitelink "Entenda a micose de unha" desvinculado (ficaram 2).
  - **Cisto:** "cisto sebáceo inflamado" (frase) pausada; negativa "benzetacil" (47 para 48); sitelink "Entenda o Cisto Sebáceo" desvinculado (ficaram 3). Orçamento foi a R$ 33,00 e voltou a **R$ 25,00** no mesmo dia: o Google estimou 7 cliques a mais por semana por R$ 52,80 (R$ 7,54 cada, contra a média de R$ 3,41).
  - **Marcação:** "melhores dermatologistas sp" e "melhores dermatologistas" pausadas; orçamento em R$ 30,00.
  - **Conta:** 9 dos 11 recursos automáticos desligados; seguem ligados nomes e logotipos de empresas. Em "Locais automatizados" (desligado) continua marcada a licença para o Google usar fotos do Perfil da Empresa.
  - **Nome da empresa na Marcação:** "Okubo Dermatologia" pausado ainda em análise; "Prime Dermatologia" (criado pela IA do Google, qualificado) é o único ativo. Teve 0 impressões de 21/11 a 19/12. Se "Nomes dinâmicos de empresas" for desligado, pode sair.
- Orçamento por dia a partir de 04/01: R$ 60,00 (Marcação 30, Cisto 25, Micose 5).
