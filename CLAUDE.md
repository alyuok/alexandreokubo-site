# Site do Dr. Alexandre Okubo (alexandreokubo.com.br)

Dermatologista, CRM-SP 90.743, RQE 30.051. Diretor técnico da Prime Dermatologia e Saúde Emocional.
Objetivo do site: SEO, GEO e AEO, atrair pacientes particulares e construir autoridade.
**Foco em SEO e GEO (regra fixa, muito importante, pedido dele em 10/11):** todo artigo e página existe para ser encontrado no Google e citado por ferramentas de IA. Qualquer texto novo ou revisão de linguagem preserva isso: H1 e title com o termo que as pessoas buscam (e o local, quando couber); `answer` direto no topo; subtítulos no formato das perguntas reais; nome popular ao lado do termo técnico; links internos com âncora descritiva; números com fonte. Nunca trocar um termo buscado por sinônimo só para evitar repetição, nem cortar a resposta direta para deixar o texto mais "literário".
Astro 5 estático, GitHub alyuok/alexandreokubo-site, Cloudflare Pages (`npm run build`, saída `dist`, Node 22).
Pendências abertas: `PENDENCIAS.md` (atualize ao concluir ou criar uma). Antes de criar uma pendência, veja se ela pertence ao clinicaprime; se sim, escreva lá. Google Ads e GA4 `G-PYB8EG1D9J` são deste repositório; perfil do Google, GA4, domínios e DNS da Prime são do clinicaprime. O outro arquivo só aponta, sem copiar número nem status.
Outros agentes (Codex, Cursor etc.) leem `AGENTS.md`, que só aponta para este arquivo. Este `CLAUDE.md` é a fonte única das regras: mudanças vão aqui, nunca no `AGENTS.md`.

## Como falar com ele
- Responda em português. Seja conselheiro, não assistente: a verdade desconfortável vem na primeira linha.
- Marque afirmações com [Certeza], [Provável] ou [Chute]. Sem elogios vazios.
- Ao discordar: "Discordo porque [motivo]. No seu lugar, eu faria [alternativa]. O risco da sua abordagem é [problema]."
- Mantenha a posição se ele insistir sem fato novo.

## Regra de ouro
Nada vai para produção sem o "aprovado" explícito dele. Para pequenas trocas de link ou dado, um "pode …" explícito vale como autorização.

## Onde fica cada coisa
- Dados da entidade (nome, CRM, RQE, clínicas, telefones, redes, Doctoralia, GA4/Ads): `src/data/site.ts`. Tudo sai daqui, com grafia idêntica.
- Artigos: `src/content/blog/<slug>.md`; esquema em `src/content.config.ts`.
- Páginas de serviço: `src/pages/dermatologia-clinica.astro`, `cirurgia-dermatologica.astro`, `dermatologia-estetica.astro` (layout `Service.astro`).
- Landing pages: `micose-de-unha.astro`, `unha-encravada.astro`. Cliques rastreados com `data-event` (ex.: `whatsapp_encravada`).
- Bloco "Leia também": `src/components/Related.astro`, usado nas 3 páginas de serviço.
- Categoria "Estilo de vida e pele": `LIFESTYLE` em `src/lib/posts.ts`, página `/blog/estilo-de-vida/`. Não é especialidade.
- Rascunhos aparecem só com `PREVIEW_DRAFTS=1` ou em branch diferente de `main` (`src/lib/posts.ts`).

## Fluxo de um artigo
1. Pesquise no PubMed (ver "Fontes") e escreva `src/content/blog/<slug>.md` com `status: rascunho`.
2. Frontmatter: `title`, `description`, `answer` (resposta direta de 2 a 3 frases, AEO), `pubDate`, `reviewedDate`,
   `category` (`'Pele'`, `'Unhas'`, `'Cabelos'` ou `'Estilo de vida e pele'`; as duas do meio foram incluídas em 10/11), `about` (termos médicos), `sources` (`label` + `url`), `status`.
3. Rode `PREVIEW_DRAFTS=1 npm run build`. A conferência (`scripts/check-dist.mjs`) roda no fim e para em links internos quebrados, páginas fora do sitemap e 404 indexável.
   Também avisa, sem parar, title acima de 70 e descrição acima de 160 caracteres, `answer` fora de 2 a 3 frases e fonte sem DOI nem PubMed (INCA liberado). Categoria fora da lista quebra o build.
4. Faça o commit e o push para `main` e `rascunhos`. O rascunho fica escondido em produção.
5. Confirme a prévia: `https://rascunhos.alexandreokubo-site.pages.dev/blog/<slug>/`. A produção deve dar 404.
6. Mande a ele: link da prévia, resumo das seções, o que ficou de fora e por quê.
   Mande também perguntas numeradas sobre a prática dele: técnica, aparelho, o que faz ou encaminha.
   Nunca afirme que ele faz algo que não confirmou.
7. Aplique as respostas e republique a prévia. Espere o "aprovado".
8. Na publicação, use `status: aprovado`, `pubDate` e `reviewedDate` com `date +%F`.
   Adicione o link no `Related` da página de serviço correspondente e faça o build sem `PREVIEW_DRAFTS`.
   Confirme que o artigo está em `dist/sitemap-0.xml`. O sitemap é automático.
9. Faça o push para `main` e `rascunhos`. Confirme no ar que o artigo dá 200 e que o link aparece na página de serviço.
10. Lembre-o de pedir a indexação da URL nova no Google Search Console.

Mudanças em páginas que não são artigos não têm trava de rascunho. Faça-as numa branch lateral e publique só a prévia:
`git push origin <branch>:rascunhos`. Depois do aprovado: `git checkout main && git merge --ff-only <branch> && git branch -d <branch>`.
Em seguida faça o push para os dois destinos.

## Comandos
```sh
PREVIEW_DRAFTS=1 npm run build   # build com rascunhos (conferência local)
npm run build                    # build de produção; roda a conferência no fim e para se houver erro
npm run check                    # só a conferência, sobre o dist já gerado
git -c user.email=alyuok@gmail.com -c user.name="Alexandre Okubo" commit -m "..."
git push origin main             # produção (alexandreokubo.com.br)
git push origin main:rascunhos   # prévia (rascunhos.alexandreokubo-site.pages.dev)
# conferir no ar, sem cache (o deploy leva de 1 a 2 min):
for i in $(seq 1 20); do curl -s -o /dev/null -w '%{http_code}\n' "https://alexandreokubo.com.br/blog/<slug>/?v=$i$RANDOM"; sleep 15; done
```
Mensagens de commit em português.
Capturas de tela: playwright com `executablePath: '/opt/pw-browsers/chromium'`, largura 390 px para celular. A pasta `previa/` é ignorada pelo git.

## Regras do CFM (Resolução 2.336/2023)
- Sem promessa de resultado ou de cura. Use "pode ajudar", "controle", "melhora".
- Doença crônica (melasma, rosácea) é descrita como "sem cura definitiva, mas controlável".
- Sem superlativos sem evidência ("o mais eficaz", "o melhor"). Use "considerada o tratamento de referência".
- Sem preços, sem fotos de antes e depois. Esquemas e ilustrações são permitidos (ex.: SVG dos tipos de cicatriz).
- CRM-SP 90.743 e RQE 30.051 visíveis. "Medicina estética" nunca aparece como especialidade.
- Sem nome de colega nem indicação nominal de outro profissional. Ao encaminhar, cite só a especialidade.
- Carla Okubo não aparece no site.
- Medicamentos e produtos pelo nome genérico. Exceções de aparelho: Lunula (site e anúncios) e Plasmage (anúncios; decisão dele em 07/11/2026).
- Em anúncio (Google Ads), nunca use marca de medicamento.
- "Ozempic" só aparece como nome do fenômeno, entre aspas: o chamado "Ozempic face".
- "Botox" pode aparecer no texto do site, entre aspas, como nome popular da toxina botulínica (decisão dele em 14/11/2026). Nunca em anúncios.

## Fontes
- Use o PubMed (ferramentas MCP do PubMed) e prefira diretrizes, consensos, meta-análises e ensaios randomizados.
- Cada fonte em `sources` leva o DOI (`https://doi.org/...`). Sem DOI, use `https://pubmed.ncbi.nlm.nih.gov/<PMID>/`.
- Confira cada número do texto (n, %, HR, semanas) no resumo da fonte citada. Se não estiver lá, tire ou reescreva.
- Material colado por ele já trouxe erros, como número atribuído ao autor errado, duração errada ou direção do efeito invertida.
  Confira tudo e aponte os erros a ele.
- Estudo preliminar ou observacional é descrito como tal. Diga "associação", não "causa".
- Preprints (bioRxiv, medRxiv) não entram em `sources` nem no texto (decisão dele em 10/11). Exceção só com autorização dele, descritos como "estudo preliminar, ainda sem revisão por pares".
  Se o preprint já foi publicado em revista, cite a versão publicada, com o DOI da revista. Números sempre conferidos no resumo (abstract) original, nunca em resumo gerado por ferramenta.
- Fora do Claude (Codex e outros agentes): para conferir números, busque o abstract completo pela API oficial do PubMed (efetch), não pela saída resumida ou compactada de plugins, que pode vir truncada (teste de 10/11).
- Exceção de fonte fora do PubMed: números do INCA (estimativas oficiais de câncer no Brasil), com o link da página do INCA (autorizado por ele em 16/11/2026).
- Separe o que é evidência do que é relato de pacientes.

## Estilo de escrita dos artigos
- Português do Brasil, leigo, frases curtas, sem jargão. Termo técnico vem explicado: "vasinhos (telangiectasias)".
- Abertura com uma fala ou situação real do consultório. Depois, o que é, as causas, os gatilhos e o tratamento.
- No fim, "Nem todo X é Y" (diagnóstico diferencial) e "Quando procurar um dermatologista".
  A última linha é o link para a página de serviço.
- Primeira pessoa na prática dele ("uso", "examino", "na consulta, avalio"). "Você" para o leitor.
- Subtítulos `##` e `###`. Listas com o início em negrito. Sem travessões. Sem emojis.
- Dieta e estilo de vida: oriente sem proibir. Nada de listas de alimentos proibidos sem evidência.
  Prefira "observe" e o diário de gatilhos.
- Links internos para artigos relacionados no meio do texto, com texto âncora descritivo.

## Revisão anti-clichê (antes de mandar qualquer rascunho)
Regra dele (09/11): ao terminar qualquer artigo ou página, rode um agente separado (ferramenta Agent) que revisa a linguagem com o glossário e aponta o que soa como IA. Aplique as correções antes de mandar a prévia.
Glossário completo: `docs/glossario-cliches-ia.md`. O que denuncia texto de IA é a concentração, não uma palavra isolada.
- **Corte sempre:** "é importante notar/ressaltar", "vale ressaltar/lembrar", "cabe destacar", "merece destaque",
  "este é o ponto mais importante", "em suma/em resumo/em conclusão", "a boa notícia é", "o segredo está em", "a chave é".
- **Troque o vocabulário inflado:** crucial/fundamental/essencial → importante, ou diga a consequência;
  potencializar/alavancar → aumentar, usar; robusto → o dado (n, número de estudos); jornada → tratamento;
  desempenha um papel em → o verbo direto ("dormir pouco aumenta…"); serve como/representa → é; oculto/silencioso → diga por que passa despercebido.
- **Estruturas:** "não é X, é Y" no máximo uma vez por texto, e só se a confusão for real e comum (ex.: rosácea x acne).
  Nada de "sem X, sem Y, apenas Z", pergunta retórica seguida de resposta ("O resultado? …") nem trio de adjetivos.
- **Conectivos:** no máximo dois "além disso" ou "por outro lado" por artigo, e nunca abrindo parágrafos seguidos. Prefira "mas", "e", "por isso".
- **Formatação:** negrito só no início dos itens de lista e, no meio do texto, no máximo um destaque por seção.
  Use prosa quando houver causa e consequência. Varie o tamanho de frases, parágrafos e listas (nem toda lista tem 3 itens).
- **Teste final:** apague a expressão suspeita. Se o sentido não muda, ela fica de fora.
  O último parágrafo traz algo novo (quando procurar, próximo passo), nunca um resumo do início.

## O que ele já decidiu sobre a prática
- **Clínicas:** Prime (Vila Clementino, SP: clínica, cirúrgica e estética) e Clínica Portugal (Centro, Santo André: clínica, cirúrgica e estética; lá não há lasers nem luz intensa pulsada, mas há microagulhamento e plasma).
  Agenda: Doctoralia (URL em `site.ts`), em que o paciente escolhe entre as duas unidades.
- **Injetáveis:** toxina botulínica; ácido hialurônico; bioestimuladores (ácido poli-L-láctico, hidroxiapatita de cálcio, policaprolactona); fios de PDO.
- **Toxina botulínica (confirmado em 14/11/2026):** rugas do terço superior, rugas acima do lábio ("código de barras", confirmado em 16/11), hiperidrose (axilas, mãos e pés), bruxismo e hipertrofia do masseter, sorriso gengival, bandas platismais, queixo, contorno da mandíbula (Nefertiti, como auxílio na flacidez), vermelhidão e flushing da rosácea e microdoses para poros e oleosidade (acrescentados em 16/11), nas duas clínicas. Creme anestésico e gelo antes. Depois: não massagear e evitar exercício intenso no mesmo dia. Retorno de 15 a 20 dias, sem custo. Não aplica na gravidez nem na amamentação.
- **Bioestimuladores (confirmado em 16/11/2026):** em média 3 sessões mensais, conforme a flacidez. Cânula, anestésico misturado ao produto e anestésico em creme. Orienta massagem em casa depois do ácido poli-L-láctico. Inchaço nos 2 primeiros dias; hematoma se atingir vaso. Não aplica na gravidez, na amamentação nem com infecção ativa. Aplica também no corpo, nas duas clínicas. Combina com aparelhos em sessões separadas. Flacidez acentuada: encaminha para cirurgião plástico.
- **Aparelhos:** luz intensa pulsada; Nd:YAG Q-switched 1064 nm e 532 nm (inclui o modo toning; não tem pulso longo; confirmado em 16/11/2026, marca não citada no site); Er:YAG ablativo; plasma; microagulhamento robótico;
  depilação com laser de diodo; laser Lunula para micose de unha (lasers e luz intensa pulsada só na Prime).
  Laser de CO2: alugado, mas pode ser citado no site (decisão dele em 16/11/2026, "fazemos muito"). Ultrassom microfocado: aluga quando necessário. Não citar no site.
- **CO2 e Er:YAG (confirmado em 16/11/2026, só na Prime):** ambos fracionados, mesmas indicações (rugas finas, textura, cicatrizes de acne, poros, manchas, rugas em volta dos olhos e da boca), anestésico em creme, em geral 1 sessão (pode repetir), recuperação de 4 a 6 dias com cerca de 3 dias de folga, sol evitado por pelo menos 15 dias. Antiviral para quem já teve herpes; não faz com isotretinoína recente; queloide depende de avaliação; evita em pele morena e negra; sem restrição de estação. Os dois dermatologistas aplicam. Não mencionar que o CO2 é alugado (aluga pela demanda).
- **Câncer de pele (confirmado em 16/11/2026):** faz biópsia de lesões suspeitas no consultório; opera carcinoma basocelular e espinocelular nas duas clínicas; no melanoma, faz a biópsia e encaminha se confirmar. Ceratose actínica: trata, principalmente com crioterapia e imiquimode. Exame da pele anual para pele clara com muitas pintas.
- **Ceratose actínica (confirmado em 27/11/2026):** usa sobretudo crioterapia (a maioria dos casos) e imiquimode (para o campo de cancerização, aplicado em casa de segunda a sexta, conforme a prescrição). Explica ao paciente o que esperar da crioterapia (bolha, crosta, cicatrização). Trata lábio e couro cabeludo do mesmo jeito. No início, reavalia a pele todo mês. Faz biópsia no consultório quando a dermatoscopia levanta suspeita. Prescreve nicotinamida oral (vitamina B3) em casos selecionados. Não confirmou: semanas de uso do imiquimode, intervalo de reavaliação depois do início, e uso de 5-fluorouracila, terapia fotodinâmica, ácido tricloroacético ou laser nessa indicação (citar só como opções das diretrizes, nunca como prática dele).
- **Queda de cabelo (confirmado em 16/11/2026):** exames: hemograma, ferritina, tireoide, vitamina D, zinco, B12 e hormônios conforme a anamnese. Alopecia androgenética: minoxidil tópico e oral, finasterida, dutasterida, espironolactona em mulheres. Procedimentos: infiltração de corticoide, microagulhamento, MMP, intradermoterapia, crioterapia com nitrogênio líquido. Transplante capilar: encaminha. Alopecia areata extensa: prescreve remédios orais, como inibidores de JAK. Espironolactona: citar só que não pode ser usada na gravidez; ele não exige anticoncepcional para prescrever (16/11).
- **Dermatites (confirmado em 16/11/2026):** atópica: usa biológicos e inibidores de JAK. Contato: encaminha o teste de contato. Seborreica: todos os tratamentos, menos fototerapia. Em 17/11: corticoide tópico, tacrolimo/pimecrolimo e manutenção proativa 2x/semana na atópica; biológicos dupilumabe e lebriquizumabe (não usa tralocinumabe); JAK upadacitinibe, abrocitinibe, baricitinibe; teste de contato: encaminha ao alergista; seborreica resistente: isotretinoína em dose baixa e antifúngico oral; sem teleconsulta citada no artigo; tratamento sem resposta: revisa o diagnóstico.
- **Psoríase (confirmado em 16/11/2026):** prescreve imunobiológicos; encaminha fototerapia; suspeita de artrite psoriásica: pede avaliação reumatológica. Em 17/11: usa as três classes de imunobiológicos (anti-TNF, anti-IL-17, anti-IL-23); metotrexato por via oral; corticoide tópico e análogo da vitamina D; exames antes do biológico, incluindo tuberculose; pergunta sobre articulações, peso e exames e examina unhas e articulações na consulta. Também: infiltração de corticoide na unha; na invertida, tacrolimo/pimecrolimo e biológicos; na dúvida com micose, examina couro cabeludo, unhas e umbigo.
- **Urticária (confirmado em 16/11/2026):** usa omalizumabe na crônica; em geral não encaminha para alergista. Em 17/11: lista de alimentos dele (alto teor de histamina e liberadores), teste de pelo menos 1 mês com reintrodução; anti-histamínico de 2ª geração diário com aumento de dose; corticoide oral por poucos dias nas crises fortes; exames: hemograma, PCR/VHS, TSH e anticorpos da tireoide; acompanha no consultório.
- **Fios de PDO (confirmado em 16/11/2026):** lisos e espiculados, do pescoço para cima, nas duas clínicas. Anestesia no trajeto do fio espiculado; lisos sem anestesia. Espiculados/moldados: evitar movimentos amplos (bocejar), dormir de barriga para cima se possível, sem atividade física por 2 semanas, não massagear. Sessão de cerca de 45 minutos; recuperação de pelo menos 7 dias; efeito em média de 6 meses (16/11). Também usa fios moldados; agulha ou cânula conforme o fio; repetição caso a caso; revisão após 1 mês; não aplica na gravidez, amamentação, infecção ativa, doença autoimune ativa nem com anticoagulante; combina com toxina e bioestimulador em sessões separadas (17/11).
- **Clipping ungueal (confirmado em 29/11/2026):** faz no consultório, nas duas clínicas, nos casos difíceis (diagnóstico duvidoso, resistência ao tratamento), sempre junto com o exame micológico e a cultura. Usa também na melanoníquia e na dúvida com psoríase. Preparo: tirar o esmalte, deixar a unha crescer 2 semanas e suspender os antifúngicos tópicos e orais 2 semanas antes. Resultado em 15 a 20 dias.
- **Olheiras (confirmado em 01/12/2026):** Nd:YAG toning na olheira marrom, sessões mensais, pelo menos 3; luz intensa pulsada quando há vasinhos; preenchimento com ácido hialurônico com cânula, nas duas clínicas; Plasmage na flacidez leve da pálpebra; cremes clareadores (citar pelo nome genérico: isobutilamido tiazolil resorcinol, 2-mercaptonicotinoil glicina, alfa-arbutina, niacinamida, ácido kójico); na consulta, estica a pele; bolsas e excesso de pele: encaminha ao cirurgião plástico ou ao oftalmologista.
- **Carcinomas (confirmado em 30/11/2026):** retirada sempre com margem de segurança e peça para exame; cirurgia de Mohs: encaminha para cirurgião de Mohs; basocelular superficial: imiquimode; revisão da pele a cada 3 meses no início, depois a cada 6 meses.
- **Melanoma (confirmado em 29/11/2026):** autoexame a cada 3 meses (não todo dia, para não gerar ansiedade); melanoma confirmado: encaminha para a equipe de oncologia; faz o acompanhamento da pele depois do tratamento; faz a biópsia da matriz ungueal na faixa escura da unha.
- **Herpes-zóster e vacina (confirmado em 29/11/2026):** recomenda a vacina recombinante antes de inibidor de JAK, biológico ou metotrexato; não aplica a vacina, encaminha para clínica de vacinação; trata o zóster agudo com antiviral sistêmico; zóster no olho: encaminha ao oftalmologista. Vacina e demência: só como associação, sem indicação para prevenir demência ou Alzheimer.
- **Pintas:** faz dermatoscopia na consulta. Não faz mapeamento corporal total; não prometa esse exame.
- **Preparo para a consulta (confirmado em 27/12/2026):** orienta vir sem maquiagem quando a queixa é no rosto e sem esmalte quando é na unha.
- **Teleconsulta:** atende por teleconsulta (agendada pela Doctoralia).
- **Fotos de pacientes:** só com autorização escrita do paciente (confirmada em 30/10 para a unha encravada e o cisto, e em 05/11 para a foto da dermatoscopia em `/avaliacao-de-pintas/` a da placa no artigo de xantelasma e a da dermatoscopia no artigo de ceratose seborreica, com diagnóstico confirmado), sem identificação e sem metadados (GPS, data).
  Legenda: "Foto de paciente, publicada com autorização." A foto logo após o plasma no xantelasma (crostas) não foi usada: lê-se como antes e depois. Imagem com pus ou ferida aberta não vai para página que recebe anúncios.
- **Melasma:** ácido tranexâmico oral quando indicado e com microagulhamento (drug delivery); Nd:YAG toning; peelings superficiais.
  Evita luz intensa pulsada no melasma.
- **Acne:** prescreve espironolactona; usa isotretinoína em dose baixa; faz infiltração de corticoide em nódulos.
- **Acne na mulher adulta (confirmado em 27/11/2026):** investiga hormônios quando há menstruação irregular, aumento de pelos, queda de cabelo ou acne que não melhora com o tratamento. Pede perfil hormonal completo, inclusive adrenal. Anticoncepcional: encaminha ao ginecologista. Para a isotretinoína, pede teste de gravidez obrigatoriamente. Usa bastante a minidose (isotretinoína em dose baixa). Na consulta, analisa o tipo de pele e os produtos que a paciente já usou. Não confirmou: quais exames hormonais específicos, contracepção durante a isotretinoína, e teste de gravidez ou contracepção antes da espironolactona (citar só que ela não pode ser usada na gravidez).
- **Cicatrizes de acne:** subcisão com agulha, em mais de uma sessão, com recuperação de menos de 1 semana; CROSS com ácido tricloroacético.
  As técnicas combinadas são feitas em sessões separadas.
- **Unha encravada:** cantoplastia com matricectomia cirúrgica, com anestesia local, nas duas clínicas. Não usa fenol (proibido no Brasil).
  A recuperação varia caso a caso, então não cite prazo.
- **Unha encravada sem cirurgia (confirmado em 08/12/2026, nas duas clínicas):** tenta sempre o tratamento conservador nos casos iniciais, com acompanhamento de perto. Mostra na consulta o algodão sob a borda livre e a microporagem, e o paciente repete em casa (micropore até perder a tração; algodão trocado a cada 2 a 3 dias). Não usa calha nem órtese. Creme com corticoide e antibiótico; antibiótico oral quando já é caso cirúrgico. Granuloma: cauterização ou crioterapia. Espera semanas ou meses antes de indicar a cantoplastia. Faz a biópsia do granuloma que não melhora no consultório.
- **Foliculite (confirmado em 09/12/2026):** mais vê bacteriana, pelo encravado e furúnculo. Na grande maioria não pede exame. Antibiótico em geral tópico (mupirocina, ácido fusídico, clindamicina). Só descolonização do paciente (não trata a casa). Malassezia: cetoconazol tópico e antifúngico oral, com xampu de manutenção. Depilação a laser de diodo da Prime no pelo encravado, até fototipo IV a V com parâmetros conservadores. Drena furúnculo quando necessário. Infiltra as lesões mais inflamadas; isotretinoína oral nos casos muito recorrentes. Atende foliculite decalvante. Na Clínica Portugal, só remédio, e orienta o laser quando necessário.
- **Hidradenite supurativa (confirmado em 10/12/2026):** trata, sobretudo casos leves a moderados. Prescreve os três imunobiológicos (adalimumabe, secuquinumabe, bimequizumabe). Antibiótico oral: tetraciclinas (doxiciclina) e clindamicina com rifampicina. Infiltra corticoide no nódulo inflamado. Cirurgia (destelhamento e retiradas): encaminha ao cirurgião. Indica a depilação a laser de diodo da Prime. Em casos selecionados: isotretinoína, metformina, espironolactona e agonistas de GLP-1. Pede glicemia e exames metabólicos e encaminha ao endocrinologista quando há obesidade ou diabetes. Indica o ultrassom de alta frequência (dermatológico) para diagnóstico precoce e estadiamento, executado em serviços de imagem; ele não faz o exame.
- **Alopecia areata (confirmado em 12/12/2026):** trata sempre, desde a primeira falha. Infiltração de corticoide diluído, em concentração baixa, a cada 4 semanas, também na barba e nas sobrancelhas (não fala do risco de atrofia ao paciente). Crioterapia superficial nas placas, não na forma universal. Corticoide em loção, associado ou não ao minoxidil tópico. Casos agressivos e extensos: pulso de corticoide oral, sulfassalazina, metotrexato. Inibidores de JAK: baricitinibe e ritlecitinibe; antes, exames gerais e sorologias, e orienta as vacinas. Microagulhamento, MMP e intradermoterapia em casos selecionados. Exames: hemograma, ferritina, vitamina D, tireoide com anticorpos. Atende crianças sem restrição de idade. Tudo igual nas duas clínicas, inclusive a tricoscopia. Não citou imunoterapia de contato (só como opção das diretrizes).
- **Hiperidrose (confirmado em 12/12/2026):** antitranspirante (orienta principalmente um de cloreto de alumínio em solução alcoólica, citado pela marca por ele; no site, só o nome genérico, pela regra do CFM); oxibutinina por via oral, também em adolescentes, e evita em idosos pelos efeitos colaterais mais fortes; toxina botulínica nas axilas, mãos e pés, com anestésico em creme (mais gelo nas mãos e pés), efeito de 4 a 6 meses e às vezes mais de 6 meses nas axilas; rosto e couro cabeludo: toxina conforme a região, podendo associar oxibutinina; crianças: só oxibutinina; adolescentes: toxina conforme o caso. Simpatectomia: encaminha ao cirurgião torácico. Não faz iontoforese. Trata bromidrose com orientações e produtos tópicos antifúngicos e antibacterianos. Exames na suspeita de causa secundária: glicemia de jejum e HbA1c, TSH e T4 livre, 25-OH vitamina D.
- **Alopecia cicatricial (confirmado em 12/12/2026):** biópsia do couro cabeludo no consultório, nas duas clínicas; tudo igual nas duas clínicas. Frontal fibrosante e líquen plano pilar: dutasterida, finasterida, hidroxicloroquina, infiltração, corticoide ou tacrolimo tópico e minoxidil; líquen plano pilar resistente: metotrexato. Foliculite decalvante: doxiciclina, isotretinoína, infiltração. Foliculite dissecante: isotretinoína, imunobiológico, drenagem. Central centrífuga e tração: atende, com orientações. Lúpus discoide: trata e pede avaliação reumatológica se houver sinais sistêmicos. Procedimentos: infiltração e microagulhamento. Exames: em toda perda de cabelo, hemograma, ferritina, TSH e 25-OH vitamina D; lúpus ou colagenose: FAN, anti-DNA, anti-Ro/La, complemento e urina tipo 1; frontal fibrosante e líquen plano pilar: perfil lipídico e glicemia antes do tratamento; pústulas ou drenagem: cultura com antibiograma; descamação ou tinha: micológico direto e cultura; padrão atípico: VDRL ou FTA-ABS; quadro androgênico em mulheres: perfil hormonal conforme a clínica. Não respondeu: orientação sobre protetor solar na frontal fibrosante.
- **Queloide (confirmado em 10/12/2026):** trata nas duas clínicas. Infiltração de triancinolona (não associa 5-fluorouracila). Crioterapia. Toxina botulínica conforme o caso. Queloide muito grande: debulking (redução de volume) e depois infiltração. Indica placa ou gel de silicone e brinco de pressão. Laser conforme a avaliação. Com quem já teve queloide e vai operar, fala sobre betaterapia e encaminha (não aplica).
- **Canetas emagrecedoras:** começa o bioestimulador ainda durante o emagrecimento; usa fios de PDO.
  Ácido hialurônico quando o peso estiver mais estável.
- **Rosácea:** usa sobretudo luz intensa pulsada e Nd:YAG em alguns casos; isotretinoína em dose baixa nos refratários.
  Couro cabeludo (confirmado em 25/12/2026): doxiciclina, minociclina e isotretinoína; faz tricoscopia; não usa luz intensa pulsada nem Nd:YAG nessa região; vê mais em mulheres. Não respondeu: biópsia nesses casos e tópicos (citar só como opções dos estudos).
  Não usa gel vasoconstritor (brimonidina). Rinofima muito exuberante: encaminha para cirurgia.
- **Xantelasma:** trata com plasma e ácido tricloroacético. Colesterol alterado: encaminha para cardiologia ou endocrinologia.
- **Siringomas:** trata com Plasmage (confirmado em 07/11/2026).
- **Ceratose seborreica:** criocirurgia, eletrocoagulação e plasma, nas duas clínicas. Na dúvida diagnóstica, envia para exame.
- **Cisto sebáceo (18/11/2026):** receita antibiótico quando há sinais de infecção; faz infiltração de corticoide no cisto inflamado em alguns casos; compressa morna só para conforto até a drenagem ou cirurgia.
- **Lipoma:** na dúvida, pede ultrassom. Lipomas grandes: encaminha para cirurgião, com cirurgia no hospital. Em geral, envia a peça para exame.
- **Pintas (mapeamento):** quando o mapeamento corporal total é indicado, orienta onde fazer.
- **Teleconsulta:** por vídeo. Serve para consultas e segunda opinião, principalmente quando a lesão pode ser vista por foto ou vídeo, além de retornos e resultado de exames (21/11/2026). Pintas (dermatoscopia), lesões que precisam ser tocadas e procedimentos só no presencial.
- **Menopausa:** pelos indesejados com laser de diodo. O número de 30% de perda de colágeno está autorizado.
- **Suplementos:** biotina tem papel nas unhas frágeis. Oriente suspender 3 dias antes de exames de sangue.
  Não diga que a biotina "não tem benefício".
- **Proteína:** cite a meta de ingestão e as fontes alimentares. Não há nutricionista parceiro, então não cite um.
- **Uso de IA:** a página `/politica-editorial/` diz que ele usa ferramentas digitais, inclusive de inteligência artificial, para pesquisar e organizar os textos, e que escolhe as fontes, confere os números e aprova cada texto (aprovado por ele em 10/12/2026).
- **SBD:** membro titular da Sociedade Brasileira de Dermatologia (confirmado em 10/12/2026).
- **Cargo:** diretor técnico da Prime. "Diretor técnico" e "responsável técnico" são sinônimos (confirmado por ele em 31/10/2026).
  No texto sobre a Prime, use "diretor técnico". O "Responsável técnico" do rodapé pode ficar. Nunca "diretor clínico".
- **Redes:** o handle é alexandreokubodermato em todas as redes, inclusive o TikTok (trocado por ele em 11/12/2026).

## Medição
GA4 `G-PYB8EG1D9J`, Google Ads `AW-1066674224`, conversões em `analytics.adsConversions` (`site.ts`). Conta do Google Ads "Prime Dermato": `analytics.adsAccount` (138-068-5039, confirmado em 18/11/2026).
Os cliques em links `tel:` disparam a conversão `telefone` ("Clique telefone"), via `src/components/Analytics.astro`.
O Analytics carrega antes do aceite, com Consent Mode (sinais sem cookie até o "Aceitar"). Decisão dele em 29/10/2026: manter assim.
Só o domínio próprio mede (trava publicada em 09/12/2026, em `Analytics.astro`): a prévia (rascunhos), os `*.pages.dev` e o `npm run dev` não carregam o gtag.js nem enviam eventos ao GA4 ou conversões ao Google Ads. Para testar a medição, use alexandreokubo.com.br.
