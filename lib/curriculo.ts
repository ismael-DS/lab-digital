// Estrutura curricular do Lab Digital.
// Para escrever o conteúdo de uma aula, preencha o campo `conteudo` dela (veja o modelo em AulaConteudo).
// Aulas sem `conteudo` aparecem no site como "em produção".

export type TrilhaId = 'base' | 'alcance' | 'roteiro' | 'video' | 'design';

export type AulaConteudo = {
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
        'Camarada, a direita não posta mais que a gente porque tem razão. Posta mais porque tem método. O Lab Digital é o nosso método: aqui tu aprende produzindo de verdade, e cada missão vira uma peça que vai ao ar.',
      passos: [
        'O que é o Lab: uma formação gratuita pra produzir vídeo curto e carrossel de esquerda, só com o celular. Você estuda no seu ritmo e produz junto com os compas do grupo.',
        'O caminho: primeiro a Base Comum, que é obrigatória. Depois tudo abre: o módulo Alcance e as trilhas Roteiro, Vídeo e Design, cada uma com 3 níveis. A ordem das aulas quem escolhe é tu.',
        'Como se sobe de nível: não é assistindo aula, companheiro, é com missão aprovada. Cada nível termina numa missão, e toda missão é uma peça real.',
        'Onde a produção acontece: no grupo do WhatsApp. Toda mensagem de produção começa com o marcador da etapa: 💡 PAUTA → 📝 ROTEIRO → 🔍 CHECAGEM → 📦 PRONTO → 📲 NO AR.',
        'Sua etiqueta no grupo: coloca 📡 agora. Quando tua pauta da Base for aprovada, troca pro emoji da tua trilha + 🌱 (ex.: ✍️🌱). A cada missão aprovada, a etiqueta sobe.',
        'Como a peça vai ao ar: depois da checagem, você publica no seu perfil (que precisa estar público) e convida o @marxismo_afropindorama pra collab. A checagem responde em até 24h.',
        'Roda de Produção: um encontro opcional pelo grupo pra analisar as peças da turma. Cola lá, compa, nem que seja só pra ouvir.',
        'Teu progresso: fica salvo no celular. Se trocar de aparelho, usa o link de progresso. E cada missão aprovada libera um card no teu álbum.',
      ],
      errado: 'Fazer a peça, postar direto no seu perfil e só depois chamar o Afropin pra collab.',
      certo: 'Mandar no grupo com 🔍 CHECAGEM, ajustar o que os camaradas pedirem e só então publicar e convidar o Afropin.',
      ferramenta: { nome: 'Kit de bolso: marcadores e etiquetas pra consultar sempre que for produzir', url: '/lab/kit/' },
      treino: 'Coloca 📡 na tua etiqueta e manda no grupo um "cheguei", dizendo qual trilha tá te chamando mais.',
    },
  },
  a('b2', 'base', 0, 'De que lado a gente fala', 'A linha política do Lab: para quem falamos, contra o quê, e o que não fazemos (fake news, ataque pessoal, moralismo no lugar de luta de classes).'),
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
