// Estrutura curricular do Lab Digital.
// Para escrever o conteúdo de uma aula, preencha o campo `conteudo` dela (veja o modelo em AulaConteudo).
// Aulas sem `conteudo` aparecem no site como "em produção".

export type TrilhaId = 'base' | 'alcance' | 'roteiro' | 'video' | 'design';

export type Tela =
  | { tipo: 'capitulo'; titulo: string; texto?: string } // abre uma parte da aula
  | { tipo: 'abertura'; titulo: string; texto?: string }
  | { tipo: 'frase'; texto: string; apoio?: string } // *palavra* = destaque
  | { tipo: 'lista'; titulo: string; itens: string[]; alerta?: boolean }
  | { tipo: 'escolha'; pergunta: string; opcoes: { texto: string; certa?: boolean; explicacao: string }[] }
  | { tipo: 'certoerrado'; afirmacao: string; verdadeiro: boolean; explicacao: string }
  | { tipo: 'teste'; titulo: string; perguntas: string[]; copiar?: string }
  | { tipo: 'treino'; texto: string }
  | { tipo: 'video'; youtubeId: string };

export type AulaConteudo = {
  telas?: Tela[]; // aula em telas (formato interativo)
  apenasVideo?: boolean; // mostra só o vídeo, sem o texto
  gancho: string;
  passos: string[];
  certo: string;
  errado: string;
  ferramenta: { nome: string; url?: string; prompt?: string };
  videoYoutubeId?: string;
  treino?: string;
};

export type Aula = {
  id: string;
  trilha: TrilhaId;
  nivel: 0 | 1 | 2 | 3;
  titulo: string;
  resumo: string;
  temVideo: boolean;
  conteudo?: AulaConteudo;
};

export type Missao = {
  id: string;
  trilha: TrilhaId;
  nivel: 0 | 1 | 2 | 3;
  titulo: string;
  entrega: string;
  checklist: string[];
  etiqueta?: string;
  card?: 'fosco' | 'metal' | 'holo';
};

export type Trilha = {
  id: TrilhaId;
  nome: string;
  emoji: string;
  descricao: string;
  palavraDeOrdem?: string;
};

export const TRILHAS: Trilha[] = [
  { id: 'base', nome: 'Base Comum', emoji: '📡', descricao: 'Linha política, segurança, Instagram e pauta. Obrigatória para enviar missões.' },
  { id: 'alcance', nome: 'Alcance', emoji: '📈', descricao: 'Fazer a peça chegar em quem ainda não segue o perfil.' },
  { id: 'roteiro', nome: 'Roteiro', emoji: '✍️', descricao: 'Pauta, argumento, gancho e texto.', palavraDeOrdem: 'A palavra é arma' },
  { id: 'video', nome: 'Vídeo', emoji: '🎬', descricao: 'Gravar e editar só com o celular, com ou sem rosto.', palavraDeOrdem: 'Câmera na mão, pauta na rua' },
  { id: 'design', nome: 'Design', emoji: '🎨', descricao: 'Carrossel e capa no Canva, com a identidade do Afropin.', palavraDeOrdem: 'Arte é trincheira' },
];

export const NIVEIS = {
  1: 'iniciante',
  2: 'em produção',
  3: 'domínio',
} as const;

const a = (id: string, trilha: TrilhaId, nivel: Aula['nivel'], titulo: string, resumo: string, temVideo = false): Aula => ({
  id, trilha, nivel, titulo, resumo, temVideo,
});

export const AULAS: Aula[] = [
  // Base Comum
  {
    ...a('b1', 'base', 0, 'O que é o Lab e como funciona', 'O caminho completo: aulas, missões, marcadores do fluxo, etiquetas, collab com o Afropin e a Roda de Produção.', true),
    conteudo: {
      gancho:
        'Ó, compa: a direita não posta mais que a gente porque tem razão. Posta mais porque tem método. E o Lab Digital é o nosso. Aqui tu aprende fazendo, e cada missão vira uma peça que vai pro ar de verdade.',
      passos: [
        'O Lab é uma formação de graça pra fazer vídeo curto e carrossel de esquerda só com o celular. Tu estuda no teu tempo e produz junto com a galera do grupo.',
        'Começa pela Base Comum, que é obrigatória. Depois abre tudo: o Alcance e as trilhas de Roteiro, Vídeo e Design, cada uma com 3 níveis. A ordem das aulas é tu que escolhe.',
        'Aqui ninguém sobe de nível só assistindo aula, viu? Cada nível fecha com uma missão, e toda missão é uma peça real.',
        'A produção rola no grupo do WhatsApp. Toda mensagem de produção começa com o marcador da etapa: 💡 PAUTA → 📝 ROTEIRO → 🔍 CHECAGEM → 📦 PRONTO → 📲 NO AR.',
        'Na tua etiqueta do grupo, bota 📡 agora. Quando a pauta da Base for aprovada, troca pro emoji da tua trilha + 🌱 (tipo ✍️🌱). A cada missão aprovada, ela sobe.',
        'Passou na checagem? Aí tu posta no teu perfil (ele precisa tá público) e chama o @marxismo_afropindorama pra collab. A checagem responde em até 24h.',
        'Tem a Roda de Produção, um encontro pelo grupo pra olhar as peças da galera. Não é obrigatório, mas cola lá, nem que seja só pra ouvir.',
        'Teu progresso fica salvo no celular. Trocou de aparelho? Usa o link de progresso. E cada missão aprovada libera um card no teu álbum.',
      ],
      errado: 'Fazer a peça, postar direto no teu perfil e só depois chamar o Afropin pra collab.',
      certo: 'Mandar no grupo com 🔍 CHECAGEM, ajustar o que a galera pedir e só aí postar e chamar o Afropin.',
      ferramenta: { nome: 'Kit de bolso: os marcadores e as etiquetas pra consultar sempre que for produzir', url: '/lab/kit/' },
      treino: 'Bota 📡 na tua etiqueta e manda um "cheguei" no grupo, dizendo qual trilha tá te chamando mais.',

      videoYoutubeId: '4SuhuzWrhLE',
      apenasVideo: true,
    },
  },
  {
    ...a('b2', 'base', 0, 'De que lado a gente fala', 'A linha política do Lab em 5 partes: de que lado a gente fala; Estado, democracia e eleições; organização e teoria; raio-x da economia; e a nossa linha nas pautas quentes.'),
    conteudo: {
      gancho:
        'Camarada, todo conteúdo tem lado. Quem diz que não tem só tá escondendo o dele. Essa aula é sobre o nosso: pra quem a gente fala, com que olhar e o que a gente nunca faz. É daqui que sai o "linha política ok" que tu vai ver em todo checklist.',
      passos: [
        'Pra quem a gente fala: não é pra militância que já tá convencida. É pra classe trabalhadora que ainda não tá com a gente: a juventude da quebrada, o entregador, a professora, o tio do zap. Fala com eles, não sobre eles.',
        'Nosso eixo é a luta de classes. Toda pauta, compa, a gente pergunta: quem ganha, quem perde e quem paga a conta?',
        'A questão racial e indígena entra onde ela é parte da história, e no Brasil ela é parte de muita coisa. Mas não é carimbo pra colar em tudo: usa quando ela explica a pauta, não pra enfeitar.',
        'O alvo da crítica é o capital, a burguesia, a direita organizada e as instituições que sustentam isso. Nunca o trabalhador que pensa diferente: o tio do zap é alguém pra ganhar, não pra humilhar.',
        'Sobre o PT e a esquerda institucional, nossa posição é combativa. A gente critica pelas escolhas políticas: ajuste fiscal, alianças, o que foi prometido e não entregue. Sem moralismo: nada de "bando de ladrão" ou "traidor", porque esse é o discurso da direita e só fortalece ela.',
        'A gente fala de tudo, mas cada assunto tem uma linha. Se a pauta é sensível e tu não sabe qual é a nossa posição, levanta no grupo antes de produzir. A linha a gente constrói junto.',
        'As linhas vermelhas, que nunca passam na checagem: informação falsa ou sem fonte; ataque pessoal ou exposição de gente comum; racismo, machismo, LGBTfobia ou capacitismo, nem de brincadeira; humilhar a própria classe; e incitar violência, que além de errado dá problema jurídico pra quem posta.',
      ],
      errado: '"O PT é um bando de traidor vendido." Moraliza, não explica nada e repete o discurso da direita.',
      certo: '"O ajuste fiscal aperta o investimento social pra garantir o pagamento de juros. Quem paga essa conta é a gente." Critica a escolha política e mostra quem perde.',
      ferramenta: {
        nome: 'O teste da linha: responde antes de mandar pra checagem. É o mesmo teste que a checagem usa.',
        prompt:
          'TESTE DA LINHA\n1. Fica claro quem ganha, quem perde e quem paga a conta?\n2. A crítica mira o capital, a direita ou uma escolha política, e não o trabalhador comum?\n3. Tem fonte pra cada fato?\n4. Passa longe de todas as linhas vermelhas?\n5. Se a pauta é sensível, a nossa linha sobre ela já foi combinada no grupo?\nTudo sim? Manda pra checagem.',
      },
      treino: 'Pega uma notícia da semana e responde as 5 perguntas do teste da linha sobre ela. Se travar em alguma, puxa o assunto no grupo.',
      telas: [
        { tipo: 'capitulo', titulo: 'De que lado a gente fala', texto: 'Pra quem a gente fala, com que olhar e o que a gente nunca faz.' },
        { tipo: 'abertura', titulo: 'Todo conteúdo tem *lado*.', texto: 'Quem diz que não tem só tá escondendo o dele.' },
        { tipo: 'frase', texto: 'Essa aula é sobre o *nosso*.', apoio: 'É daqui que sai o "linha política ok" de todo checklist. São 5 partes curtas, e o site guarda onde tu parou.' },
        {
          tipo: 'escolha',
          pergunta: 'Pra quem a gente fala?',
          opcoes: [
            { texto: 'Pra militância que já concorda com a gente', explicacao: 'Quem já tá com a gente não precisa ser convencido. Falar só pra eles é eco.' },
            { texto: 'Pra classe trabalhadora que ainda não tá com a gente', certa: true, explicacao: 'A juventude da quebrada, o entregador, a professora, o tio do zap.' },
            { texto: 'Pra direita, pra ganhar o debate com ela', explicacao: 'Debate com a direita vira palco pra ela. A gente fala com quem tá no meio.' },
          ],
        },
        { tipo: 'frase', texto: 'Fala *com* eles, não *sobre* eles.' },
        { tipo: 'lista', titulo: 'Nosso eixo: a luta de classes', itens: ['Quem *ganha*?', 'Quem *perde*?', 'Quem *paga a conta*?'] },
        { tipo: 'frase', texto: 'Raça e povos indígenas entram onde *explicam* a pauta.', apoio: 'No Brasil, isso explica muita coisa. Mas não é carimbo pra colar em tudo.' },
        {
          tipo: 'certoerrado',
          afirmacao: 'O tio do zap que compartilhou fake news é o nosso inimigo.',
          verdadeiro: false,
          explicacao: 'O alvo é o capital, a burguesia e a direita organizada. O tio do zap é alguém pra ganhar, não pra humilhar.',
        },
        {
          tipo: 'escolha',
          pergunta: 'Qual dessas críticas ao governo é a nossa?',
          opcoes: [
            { texto: '"O PT é um bando de traidor vendido."', explicacao: 'Moraliza, não explica nada e repete o discurso da direita.' },
            { texto: '"Melhor nem falar do PT, pra não ajudar a direita."', explicacao: 'Nossa posição é combativa. Ficar calado não é linha.' },
            { texto: '"O ajuste fiscal aperta o investimento social pra garantir os juros. Quem paga a conta é a gente."', certa: true, explicacao: 'Critica a escolha política e mostra quem perde.' },
          ],
        },
        { tipo: 'frase', texto: 'Combativos com a esquerda institucional, *sem moralismo*.', apoio: 'A gente critica escolhas: ajuste fiscal, alianças, promessa que não foi cumprida.' },
        { tipo: 'frase', texto: 'A gente fala de *tudo*.', apoio: 'Mas cada assunto tem uma linha. Pauta sensível e tu não sabe a nossa posição? Levanta no grupo antes de produzir. A linha a gente constrói junto.' },
        {
          tipo: 'lista',
          titulo: 'Linhas vermelhas: nunca passam na checagem',
          alerta: true,
          itens: ['Informação falsa ou sem fonte', 'Ataque pessoal ou exposição de gente comum', 'Racismo, machismo, LGBTfobia ou capacitismo', 'Humilhar a própria classe', 'Incitar violência (também dá problema jurídico)'],
        },
        {
          tipo: 'certoerrado',
          afirmacao: 'Uma piada racista "de leve" pode, se ajudar a pauta a viralizar.',
          verdadeiro: false,
          explicacao: 'Nem de brincadeira. Linha vermelha não tem exceção.',
        },

        { tipo: 'capitulo', titulo: 'Estado, democracia e eleições', texto: 'Como um leninista lê o Estado, e por que isso muda o jeito de fazer conteúdo.' },
        { tipo: 'frase', texto: 'O Estado *não é neutro*.', apoio: 'É o instrumento com que uma classe organiza o seu domínio sobre as outras. Lênin desenvolve isso em "O Estado e a Revolução", de 1917.' },
        { tipo: 'frase', texto: 'A democracia burguesa é a *forma mais estável* desse domínio.', apoio: 'Tem eleição e tem direito no papel. Mas o essencial (juros, orçamento, propriedade) não passa pelo teu voto.' },
        {
          tipo: 'lista',
          titulo: 'Quem decide de fato',
          itens: [
            'O Banco Central "independente" segurou a Selic em *13,75%* na última reunião de 2026',
            'O setor público pagou *R$ 1,2 trilhão* em juros em 12 meses, até outubro de 2026',
            'O arcabouço fiscal põe teto no gasto social, mas *não põe teto nos juros*',
          ],
        },
        { tipo: 'frase', texto: 'Mas ela *afeta a tua vida*.', apoio: 'Salário mínimo, aposentadoria, SUS, polícia, orçamento da escola. Por isso a gente não ignora: disputa, denuncia e defende cada direito que a luta arrancou.' },
        {
          tipo: 'escolha',
          pergunta: 'Diante da democracia burguesa, a nossa posição é:',
          opcoes: [
            { texto: 'Defender ela como está, contra a extrema direita', explicacao: 'Isso transforma o limite em horizonte. A extrema direita se combate com organização, não com ilusão no regime.' },
            { texto: 'Ignorar: eleição é farsa, tanto faz', explicacao: 'Esse é o esquerdismo que Lênin criticou. "Tanto faz" não é a realidade de quem depende do SUS.' },
            { texto: 'Disputar e denunciar, sem ilusão de que a mudança estrutural sai dali', certa: true, explicacao: 'A gente ocupa o espaço, usa como tribuna e mostra os limites dele.' },
          ],
        },
        { tipo: 'frase', texto: '*Esquerdismo*, a doença infantil.', apoio: 'Em 1920, Lênin escreveu contra comunistas que se recusavam a atuar no parlamento e nos sindicatos "reacionários". Pra ele, recusar era abandonar as massas exatamente onde elas estão.' },
        { tipo: 'frase', texto: 'O parlamento é *tribuna*, não caminho.', apoio: 'Eleição e mandato servem pra denunciar, organizar e apresentar o programa. A transformação estrutural vem da organização da classe, fora dali.' },
        {
          tipo: 'lista',
          titulo: 'Quem a gente fortalece',
          itens: [
            'Candidaturas com *compromisso programático* socialista, e não só discurso',
            'Partidos como *UP, PCB e PSTU*',
            'Nomes como *Jones Manoel* (PSOL) e *Humberto Matos*',
            'Critério acima da sigla: *programa, prática e independência* em relação ao governo e ao mercado',
          ],
        },
        {
          tipo: 'certoerrado',
          afirmacao: 'Se o candidato é de esquerda, a gente apoia.',
          verdadeiro: false,
          explicacao: 'Rótulo não basta. A pergunta é: qual o programa? Ele enfrenta o ajuste fiscal e os juros, ou administra a crise pros de cima?',
        },
        { tipo: 'frase', texto: 'Cuidado jurídico: *pedido de voto* só na campanha.', apoio: 'Fora do período eleitoral (que começa em 16 de agosto do ano da eleição), dá pra falar de candidaturas, programas e posições, mas não pedir voto explícito. E defender a superação da democracia burguesa é posição política; o que a lei pune é tentar derrubar o Estado com violência ou grave ameaça.' },

        { tipo: 'capitulo', titulo: 'Organização e teoria', texto: 'Por que nosso conteúdo serve ao coletivo, e de onde vem o nosso jeito de pensar.' },
        { tipo: 'frase', texto: 'Leninismo é, antes de tudo, *organização*.', apoio: 'Conteúdo aqui não é vitrine de influenciador. É ferramenta pra trazer gente pra dentro e fortalecer o coletivo.' },
        { tipo: 'frase', texto: 'A linha é decidida *junto* e defendida por *todo mundo*.', apoio: 'É o centralismo democrático aplicado ao conteúdo: debate livre no grupo, unidade na hora de publicar.' },
        {
          tipo: 'certoerrado',
          afirmacao: 'Se eu discordo da linha do grupo, posso postar a minha versão em collab com o Afropin.',
          verdadeiro: false,
          explicacao: 'Discordância a gente leva pro grupo e debate. Pra fora, a gente fala com uma voz só.',
        },
        { tipo: 'frase', texto: 'O marxismo *não é receita de bolo*.', apoio: 'O Brasil é sui generis: escravidão, latifúndio, dependência. A teoria é método pra ler a nossa realidade, não fórmula pra copiar de outro país.' },
        {
          tipo: 'lista',
          titulo: 'Nossas referências',
          itens: [
            'Clássicos: *Marx e Lênin*',
            'Revolucionários: *Mao, Gramsci e Enver Hoxha*',
            'Brasil: *Clóvis Moura*',
            'Hoje: *Jones Manoel, Nildo Ouriques e Lula Falcão*',
          ],
        },
        { tipo: 'frase', texto: 'A gente foge do *revisionismo*.', apoio: 'Teoria que abandona a luta de classes e a revolução pra caber na ordem. Na dúvida sobre uma referência, pergunta no grupo antes de usar.' },
        {
          tipo: 'escolha',
          pergunta: 'Como abrir um vídeo sobre imperialismo pro tio do zap?',
          opcoes: [
            { texto: '"Imperialismo é a fase superior do capitalismo, segundo Lênin."', explicacao: 'Tá certo, mas ele desliga no segundo 2. O conceito vem depois.' },
            { texto: '"Por que a gasolina sobe quando o dólar sobe, se o petróleo é nosso?"', certa: true, explicacao: 'Começa pela vida dele e chega no conceito. É assim que se traduz sem perder a teoria.' },
            { texto: '"Os Estados Unidos são do mal."', explicacao: 'Moraliza e não explica nada.' },
          ],
        },

        { tipo: 'capitulo', titulo: 'Raio-x da economia', texto: 'Os números de dezembro de 2026 que tu precisa ter na ponta da língua. Essa parte é atualizada quando eles mudarem.' },
        { tipo: 'frase', texto: 'Desemprego no *menor nível da série*: 5,1%.', apoio: 'Trimestre até outubro de 2026, segundo o IBGE. Vale perguntar sempre: que emprego é esse, com que salário e com que direitos?' },
        { tipo: 'frase', texto: 'A inflação deve fechar 2026 *acima da meta*.', apoio: 'O mercado projeta IPCA de 5,18% no ano, e o teto da meta é 4,5%. Comida e conta de luz pesam mais no bolso de quem ganha menos.' },
        { tipo: 'frase', texto: 'Selic em *13,75%*.', apoio: 'O Banco Central manteve a taxa na última reunião de 2026. Juro alto encarece o crédito, freia o emprego e engorda quem vive de renda.' },
        { tipo: 'frase', texto: '*R$ 1,2 trilhão* em juros em 12 meses.', apoio: 'É o que o setor público pagou de juros até outubro de 2026: 9% de tudo que o país produz. Esse dinheiro vai pra quem tem título da dívida: bancos e fundos.' },
        {
          tipo: 'escolha',
          pergunta: 'Só em janeiro de 2026, os juros da dívida custaram quanto do orçamento anual da Saúde?',
          opcoes: [
            { texto: '5%', explicacao: 'Muito mais.' },
            { texto: '25%', certa: true, explicacao: 'Cerca de R$ 63 bilhões em juros só em janeiro: um quarto do que a Saúde tem pro ano inteiro.' },
            { texto: '60%', explicacao: 'Menos, mas ainda assim um absurdo.' },
          ],
        },
        { tipo: 'frase', texto: 'E o ajuste fiscal *corta do outro lado*.', apoio: 'O PLP 299, aprovado no fim de 2026, baixa de 2,5% pra 2% ao ano o crescimento real do gasto público e deixa o governo travar despesas pra fazer superávit. O juro fica fora desse limite.' },
        { tipo: 'frase', texto: 'A conta é simples: *trava o social, libera o juro*.', apoio: 'É essa contradição que a gente mostra em toda pauta econômica.' },
        {
          tipo: 'lista',
          titulo: 'Teu kit de dados',
          itens: ['*IBGE*: desemprego, renda e inflação', '*Banco Central*: Selic, juros e dívida pública', '*Dieese*: salário mínimo necessário e cesta básica', '*Tesouro Transparente*: pra onde vai o orçamento'],
        },

        { tipo: 'capitulo', titulo: 'Nossa linha nas pautas quentes', texto: 'Toda pauta passa pelo mesmo método. E cada pauta tem a sua linha, numa tela só.' },
        {
          tipo: 'lista',
          titulo: 'O método em 4 perguntas',
          itens: ['O que aconteceu, *com fonte*?', 'Quem ganha, quem perde, quem *paga a conta*?', 'Qual *contradição* o governo e a direita escondem?', 'Qual a nossa *saída*: organização e luta, não só denúncia'],
        },
        {
          tipo: 'lista',
          titulo: 'Economia: ajuste, juros e Banco Central',
          itens: ['Linha: *contra o ajuste*, venha de onde vier', 'Mostra: trava o gasto social e *protege o juro*; o BC "independente" é independente do povo, não do mercado', 'Não cai em: "gastança" (discurso da direita) nem "é o possível" (discurso do governo)'],
        },
        {
          tipo: 'lista',
          titulo: 'Trabalho: 6x1, aplicativos e informalidade',
          itens: ['Linha: *fim da escala 6x1*, é concreta e une a classe', 'Mostra: o entregador de aplicativo é *assalariado disfarçado* de empreendedor', 'Não cai em: romantizar o "trabalhar pra si"'],
        },
        { tipo: 'frase', texto: 'Segurança pública: violência *não é uma coisa só*.', apoio: 'Cada tipo de crime pede uma solução diferente, no curto, médio e longo prazo. Encarceramento em massa e operação na favela não resolvem nenhum deles.' },
        {
          tipo: 'lista',
          titulo: 'Uma solução pra cada problema',
          itens: [
            'Facção é *empresa*: asfixia financeira, rastrear de onde vêm as armas, investigação e inteligência',
            'Roubo e furto: atacar a *receptação* (desmanche, celular roubado bloqueado), iluminação, policiamento onde tem assalto',
            'Violência contra a mulher: *rede de proteção* que funcione, medida protetiva fiscalizada, debate na escola contra a misoginia',
            'Prender jovem por pequeno delito é *entregar mão de obra* pra facção',
          ],
        },
        {
          tipo: 'escolha',
          pergunta: 'O que mais enfraquece uma facção?',
          opcoes: [
            { texto: 'Operação policial na favela, com mais confronto', explicacao: 'Quem morre é o da ponta, que é substituído no dia seguinte. A liderança não tá trocando tiro.' },
            { texto: 'Seguir o dinheiro: lavagem, bens e quem lucra com ela', certa: true, explicacao: 'Facção movimenta bilhões e precisa do sistema oficial pra lavar. É aí que ela sente.' },
            { texto: 'Reduzir a maioridade penal', explicacao: 'Joga o jovem em presídio dominado por facção. É recrutamento, não solução.' },
          ],
        },
        {
          tipo: 'lista',
          titulo: 'Terra e território',
          itens: ['Linha: *reforma agrária* e demarcação das terras indígenas e quilombolas; contra o marco temporal', 'Mostra: quem é dono da terra e *quem produz a comida*', 'Não cai em: "o agro sustenta o Brasil"'],
        },
        {
          tipo: 'lista',
          titulo: 'Racismo e povos indígenas',
          itens: ['Linha: o racismo *estrutura* a classe trabalhadora brasileira (Clóvis Moura)', 'Mostra: quem tá na base da pirâmide e quem morre primeiro', 'Não cai em: identitarismo liberal (representatividade em comercial de banco) nem "é tudo só classe"'],
        },
        {
          tipo: 'lista',
          titulo: 'Mulheres e LGBT',
          itens: ['Linha: violência e desigualdade são *parte da exploração*; defesa sem concessão', 'Aborto: *legal e seguro*. A decisão é da gestante, com direitos garantidos pra quem quer gestar e pra quem não quer', 'Não cai em: moralismo, nem pauta descolada da vida material'],
        },
        {
          tipo: 'lista',
          titulo: 'Internacional',
          itens: ['Linha: *anti-imperialista*. Na Palestina, é genocídio e colonização', 'Mostra: quem financia e quem lucra com a guerra; a América Latina como quintal dos EUA', 'Não cai em: *antissemitismo*. Isso é linha vermelha'],
        },
        {
          tipo: 'certoerrado',
          afirmacao: 'Criticar o Estado de Israel é antissemitismo.',
          verdadeiro: false,
          explicacao: 'Criticar um Estado e o seu projeto colonial é política. Antissemitismo é atacar judeus por serem judeus, e isso a gente nunca faz.',
        },
        {
          tipo: 'lista',
          titulo: 'Privatização e serviços públicos',
          itens: ['Linha: *contra privatizar*; SUS, educação, saneamento e Petrobras são soberania', 'Mostra: a tarifa que sobe e o serviço que piora *depois* de privatizado', 'Não cai em: defender o serviço público como ele tá; a gente defende e cobra'],
        },
        {
          tipo: 'lista',
          titulo: 'Big techs e algoritmo',
          itens: ['Linha: a gente usa a plataforma sabendo que *ela é do inimigo*', 'Mostra: quem lucra com os dados e quem decide o que tu vê', 'Não cai em: achar que o alcance é nosso; o nosso é a organização'],
        },
        { tipo: 'frase', texto: 'Pauta que não tá aqui? A gente *fecha junto*.', apoio: 'Leva pro grupo antes de produzir. Cada pauta nova ganha a sua linha aqui depois de debatida.' },
        {
          tipo: 'teste',
          titulo: 'O teste da linha: antes de mandar pra checagem',
          perguntas: [
            'Fica claro quem ganha, quem perde e quem paga a conta?',
            'A crítica mira o capital, a direita ou uma escolha política, e não o trabalhador comum?',
            'Tem fonte pra cada fato?',
            'Passa longe de todas as linhas vermelhas?',
            'Se a pauta é sensível, a nossa linha sobre ela já foi combinada no grupo?',
          ],
          copiar:
            'TESTE DA LINHA\n1. Fica claro quem ganha, quem perde e quem paga a conta?\n2. A crítica mira o capital, a direita ou uma escolha política, e não o trabalhador comum?\n3. Tem fonte pra cada fato?\n4. Passa longe de todas as linhas vermelhas?\n5. Se a pauta é sensível, a nossa linha sobre ela já foi combinada no grupo?\nTudo sim? Manda pra checagem.',
        },
        { tipo: 'treino', texto: 'Pega uma notícia da semana e passa ela pelo método das 4 perguntas e pelo teste da linha. Travou em alguma? Puxa o assunto no grupo.' },
      ],
    },
  },
  a('b3', 'base', 0, 'Segurança digital para quem produz', 'Produzir sem expor rosto, voz, casa ou rotina; verificação em duas etapas; como moderar comentários e o que fazer diante de ataques organizados e denúncias em massa.'),
  a('b4', 'base', 0, 'Como o Instagram distribui conteúdo', 'O que faz uma peça chegar longe: retenção, compartilhamento, salvamento; diferença entre Reels e carrossel.'),
  a('b5', 'base', 0, 'De onde vem a pauta', 'Pauta quente, de formação e local (bairro, cidade, categoria); como achar o recorte; a ficha de pauta.'),
  // Alcance
  a('a1', 'alcance', 0, 'Como o algoritmo decide', 'Os três sinais que mais pesam (tempo assistido, envio pelo direct e curtidas por alcance) e por que o envio é o mais forte para chegar a quem não segue.'),
  a('a2', 'alcance', 0, 'O filtro de conteúdo político', 'Como o Instagram limita conteúdo político para quem não segue a conta; entrar na pauta pela vida cotidiana, fazer a base compartilhar e ensinar seguidores a desligar o filtro.', true),
  a('a3', 'alcance', 0, 'Peça feita para ser enviada', 'O "manda pro seu tio": o que faz alguém mandar no direct ou repostar nos stories; palavras-chave e chamada na legenda.'),
  a('a4', 'alcance', 0, 'Reels de teste e constância', 'Testar ganchos só com quem não segue antes de publicar para todos; um ritmo de postagem que dá para manter.'),
  a('a5', 'alcance', 0, 'Ler os Insights da própria peça', 'Onde ver alcance, envios, salvamentos e retenção; o que mudar na peça seguinte.', true),
  // Roteiro
  a('r1-1', 'roteiro', 1, 'O gancho: os 3 primeiros segundos', 'Tipos de gancho (pergunta, dado, contradição, "ninguém te contou") e por que a maioria dos vídeos morre no segundo 2.'),
  a('r1-2', 'roteiro', 1, 'A estrutura de um vídeo de 60s', 'Gancho → uma ideia central → provocação ou chamada; quantas palavras cabem em 60s.'),
  a('r1-3', 'roteiro', 1, 'Da notícia ao argumento', 'Ler uma notícia e achar o recorte de classe: quem ganha, quem perde, o que a notícia esconde.'),
  a('r1-4', 'roteiro', 1, 'IA como assistente de roteiro', 'Prompts prontos para gerar ganchos, encurtar texto e revisar; o que nunca deixar a IA decidir.'),
  a('r1-5', 'roteiro', 1, 'Legenda que faz a peça ser encontrada', 'Primeira linha que prende, palavras-chave da pauta no texto e chamada para mandar a alguém.'),
  a('r2-1', 'roteiro', 2, 'Texto de carrossel, slide a slide', 'Capa que promete, um argumento por slide, último slide com fonte e chamada.'),
  a('r2-2', 'roteiro', 2, 'Pesquisa e checagem em 10 minutos', 'Onde buscar dados confiáveis (IBGE, Dieese, imprensa) e como checar antes de publicar.'),
  a('r2-3', 'roteiro', 2, 'Falar com quem não é militante', 'Trocar jargão por exemplo concreto do dia a dia sem perder a análise.'),
  a('r2-4', 'roteiro', 2, 'Responder a direita sem cair na armadilha', 'Não repetir o enquadramento deles, não amplificar, responder com a nossa pauta.'),
  a('r2-5', 'roteiro', 2, 'Humor e meme com pauta', 'Usar o deboche para chegar em quem não é militante sem virar piada vazia nem atacar a própria classe.'),
  a('r3-1', 'roteiro', 3, 'Séries e quadros fixos', 'Criar um quadro que volta toda semana e faz o público esperar o próximo.'),
  a('r3-2', 'roteiro', 3, 'Briefing para peça a várias mãos', 'Escrever o roteiro para que outra pessoa grave ou desenhe sem precisar perguntar nada.'),
  a('r3-3', 'roteiro', 3, 'Pauta quente em 1 hora', 'Do fato ao roteiro pronto rápido, sem perder a checagem.'),
  a('r3-4', 'roteiro', 3, 'Revisar o roteiro dos outros', 'Dar retorno usando o checklist, com cuidado e sem reescrever pela pessoa.'),
  // Vídeo
  a('v1-1', 'video', 1, 'O celular como câmera', 'Luz de janela, enquadramento vertical, áudio limpo sem microfone.', true),
  a('v1-2', 'video', 1, 'Produzir sem mostrar o rosto', 'Mãos, tela, texto animado, imagens de apoio, voz em off.'),
  a('v1-3', 'video', 1, 'Edits do zero: cortes e ritmo', 'Cortar silêncios, ritmo de um corte a cada 2 ou 3 segundos, exportar.', true),
  a('v1-4', 'video', 1, 'Legenda e texto na tela', 'Legenda automática corrigida, tamanho legível, zona segura do 9:16.', true),
  a('v2-1', 'video', 2, 'Narração: voz própria e voz de IA', 'Gravar a voz em off; ferramentas gratuitas de voz sintética e quando usar.', true),
  a('v2-2', 'video', 2, 'Trilha e efeitos sem pesar', 'Música em alta do próprio Instagram, volume abaixo da voz, efeito só para marcar virada.'),
  a('v2-3', 'video', 2, 'Imagens de apoio', 'Bancos gratuitos, prints de notícia, gravação de tela; o que pode e o que não pode usar.'),
  a('v2-4', 'video', 2, 'Capa e primeiro frame', 'Escolher o frame de capa e montar a capa que aparece no perfil.'),
  a('v2-5', 'video', 2, 'Trends e áudios em alta', 'Achar a trend ou o áudio do momento e encaixar a nossa pauta sem perder a linha.'),
  a('v3-1', 'video', 3, 'Vídeo animado sem câmera', 'Gerar vídeo animado com IA a partir da ficha de pauta, sem gastar e economizando o limite do plano grátis.', true),
  a('v3-2', 'video', 3, 'Montar com o material dos outros', 'Organizar arquivos recebidos, montar a partir do roteiro e do briefing de outra pessoa.'),
  a('v3-3', 'video', 3, 'Formatos que funcionam', 'React a notícia, fala de rua, trend com pauta; quando cada um serve.'),
  a('v3-4', 'video', 3, 'Revisar o vídeo dos outros', 'Dar retorno usando o checklist, apontando o minuto e o segundo.'),
  // Design
  a('d1-1', 'design', 1, 'Anatomia de um carrossel', 'Capa, desenvolvimento e fechamento; por que o carrossel é salvo e compartilhado.'),
  a('d1-2', 'design', 1, 'Canva do zero no celular', 'Criar no formato 4:5, usar modelos, texto, cores e exportar.', true),
  a('d1-3', 'design', 1, 'A identidade visual do Afropin', 'Cores, fontes e os modelos prontos do perfil; como usar sem descaracterizar.'),
  a('d1-4', 'design', 1, 'Imagem com IA', 'Ferramentas gratuitas, prompts prontos e cuidados: nada de rosto real nem imagem que engana.'),
  a('d2-1', 'design', 2, 'Hierarquia: o olho lê o quê primeiro', 'Tamanho, peso e posição para guiar a leitura.'),
  a('d2-2', 'design', 2, 'Dados que cabem num slide', 'Gráfico simples no Canva, um número por slide, comparações que se entendem na hora.'),
  a('d2-3', 'design', 2, 'Capas de Reels', 'A capa que aparece no perfil e no feed; padrão visual das capas do Afropin.', true),
  a('d2-4', 'design', 2, 'Imagens: direitos e bancos grátis', 'Onde achar imagens e ícones gratuitos e como creditar.'),
  a('d3-1', 'design', 3, 'Modelos reutilizáveis no Canva', 'Criar e compartilhar modelos editáveis para o grupo.', true),
  a('d3-2', 'design', 3, 'Kit visual de uma série', 'Capa, slide interno e fechamento de um quadro fixo.'),
  a('d3-3', 'design', 3, 'Design para peça a várias mãos', 'Receber roteiro e briefing, entregar no prazo, organizar arquivos.'),
  a('d3-4', 'design', 3, 'Revisar o design dos outros', 'Dar retorno usando o checklist, apontando slide e elemento.'),
];

const LINHA = 'Linha política ok';

export const MISSOES: Missao[] = [
  { id: 'm-base', trilha: 'base', nivel: 0, titulo: 'Proponha uma pauta', entrega: 'Uma pauta no grupo com o marcador 💡 PAUTA, preenchendo a ficha de pauta.', checklist: ['O tema está resumido em uma frase', 'O recorte diz o que vamos defender, e não só o assunto', 'Tem pelo menos uma fonte confiável com link', 'O formato está definido: vídeo curto ou carrossel', 'Está alinhada à linha política da aula B2'], etiqueta: 'emoji da trilha + 🌱 (ex.: ✍️🌱)' },
  { id: 'm-alcance', trilha: 'alcance', nivel: 0, titulo: 'Leia os números da sua peça', entrega: 'A análise dos Insights de uma peça sua que já foi ao ar, postada no grupo com o que muda na próxima.', checklist: ['Traz os números de alcance, envios, salvamentos e retenção', 'Compara com uma peça anterior ou com a média do Afropin', 'Aponta o que funcionou e o que não funcionou', 'Propõe uma mudança concreta para a próxima peça'] },
  { id: 'm-r1', trilha: 'roteiro', nivel: 1, titulo: 'Roteiro de um vídeo de 60s', entrega: 'Roteiro de um vídeo de até 60s a partir de uma pauta do banco.', checklist: ['O gancho está nos 3 primeiros segundos', 'Tem uma ideia central só', 'Cabe em até 150 palavras', 'Cita a fonte', 'Termina com provocação ou chamada', LINHA], etiqueta: '✍️🔥', card: 'fosco' },
  { id: 'm-r2', trilha: 'roteiro', nivel: 2, titulo: 'Texto de um carrossel', entrega: 'Texto de um carrossel de 6 a 10 slides.', checklist: ['A capa promete algo em até 8 palavras', 'Um argumento por slide', 'Até 30 palavras por slide', 'Sem jargão sem explicação', 'Fonte e chamada no último slide', LINHA], etiqueta: '✍️⭐', card: 'metal' },
  { id: 'm-r3', trilha: 'roteiro', nivel: 3, titulo: 'Série de 3 roteiros + briefing', entrega: 'Roteiros de uma série de 3 peças + o briefing de uma delas, produzida por outra pessoa do grupo.', checklist: ['As 3 peças têm um formato fixo reconhecível', 'Cada roteiro cumpre o checklist do nível 1 ou 2', 'O briefing tem referência visual, tom e duração', 'A peça a várias mãos foi ao ar', LINHA], etiqueta: '✍️✅', card: 'holo' },
  { id: 'm-v1', trilha: 'video', nivel: 1, titulo: 'Vídeo de até 60s', entrega: 'Vídeo de até 60s a partir de um roteiro aprovado (seu ou de outra pessoa).', checklist: ['Vertical 9:16', 'Até 60 segundos', 'Áudio limpo, sem ruído forte', 'Legenda corrigida do começo ao fim', 'Nenhum texto na área coberta pelos botões do Instagram', 'Algo acontece na tela nos 3 primeiros segundos', LINHA], etiqueta: '🎬🔥', card: 'fosco' },
  { id: 'm-v2', trilha: 'video', nivel: 2, titulo: 'Vídeo com narração e imagens de apoio', entrega: 'Vídeo de até 90s com narração e imagens de apoio.', checklist: ['Cumpre o checklist do nível 1 (até 90s)', 'A narração está acima da música', 'Tem pelo menos 3 imagens de apoio com uso permitido', 'Tem capa própria', LINHA], etiqueta: '🎬⭐', card: 'metal' },
  { id: 'm-v3', trilha: 'video', nivel: 3, titulo: 'Vídeo a várias mãos', entrega: 'Vídeo montado a partir do roteiro ou briefing de outra pessoa do grupo.', checklist: ['Cumpre o checklist do nível 2', 'Segue o briefing recebido (tom, duração, referência)', 'Credita as pessoas envolvidas na legenda', 'Foi ao ar em collab com o Afropin', LINHA], etiqueta: '🎬✅', card: 'holo' },
  { id: 'm-d1', trilha: 'design', nivel: 1, titulo: 'Carrossel com o modelo do Afropin', entrega: 'Carrossel de 5 a 8 slides usando o modelo do Afropin, a partir de um texto aprovado.', checklist: ['Usa o modelo do Afropin', 'Formato 4:5', 'Texto legível no celular sem dar zoom', 'Bom contraste entre texto e fundo', 'A capa faz parar o dedo', 'Fonte citada no último slide', LINHA], etiqueta: '🎨🔥', card: 'fosco' },
  { id: 'm-d2', trilha: 'design', nivel: 2, titulo: 'Carrossel de dados + capa de Reels', entrega: 'Carrossel de dados ou linha do tempo + capa de Reels para um vídeo do grupo.', checklist: ['Cumpre o checklist do nível 1', 'Pelo menos um dado mostrado em gráfico ou número em destaque', 'Cada slide tem um ponto de leitura claro', 'A capa de Reels segue o padrão do Afropin', 'Imagens com uso permitido e crédito'], etiqueta: '🎨⭐', card: 'metal' },
  { id: 'm-d3', trilha: 'design', nivel: 3, titulo: 'Kit visual de uma série', entrega: 'Kit visual de uma série (capa + 2 modelos internos), usado por outra pessoa do grupo numa peça que foi ao ar.', checklist: ['O kit tem capa e pelo menos 2 modelos internos editáveis', 'Foi compartilhado como modelo do Canva', 'Outra pessoa usou o kit numa peça publicada', 'Segue a identidade do Afropin', LINHA], etiqueta: '🎨✅', card: 'holo' },
];

export const trilhaPorId = (id: TrilhaId) => TRILHAS.find((t) => t.id === id)!;
export const aulaPorId = (id: string) => AULAS.find((x) => x.id === id);
export const missaoPorId = (id: string) => MISSOES.find((x) => x.id === id);
export const aulasDe = (trilha: TrilhaId, nivel?: number) =>
  AULAS.filter((x) => x.trilha === trilha && (nivel === undefined || x.nivel === nivel));
export const missaoDe = (trilha: TrilhaId, nivel: number) =>
  MISSOES.find((m) => m.trilha === trilha && m.nivel === nivel);
export const codigoAula = (aula: Aula) => aula.id.toUpperCase().replace('-', '.');
