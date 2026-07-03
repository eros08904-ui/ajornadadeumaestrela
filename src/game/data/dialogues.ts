import type { Dialogue } from '../types';

export const DIALOGUES: Record<string, Dialogue> = {
  // Chapter 1 - Colégio Fênix
  ch1_intro: {
    id: 'ch1_intro',
    lines: [
      { speaker: 'Narrador', text: 'Colégio Fênix. Um lugar que parecia enorme no primeiro dia...' },
      { speaker: 'Narrador', text: 'Para ALYCE, aquela manhã nublada trazia mais ansiedade do que esperança.' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Respira, Alyce. Você consegue.', expression: 'sad' },
      { speaker: 'Narrador', text: 'Mas os corredores amarelos e azuis escondiam algo que ela não esperava.' },
    ],
    onComplete: 'ch1_start_missions',
  },
  ch1_npc_professor: {
    id: 'ch1_npc_professor',
    lines: [
      { speaker: 'Professor Lima', text: 'Bem-vinda, estudante. Explore a escola e se familiarize com o ambiente.' },
      { speaker: 'Professor Lima', text: 'Lembre-se: o conhecimento é a maior arma de todos.' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Obrigada, professor.', expression: 'normal' },
    ],
  },
  ch1_npc_colega: {
    id: 'ch1_npc_colega',
    lines: [
      { speaker: 'Colega', text: 'Oi... você é nova aqui também? Que bom não estar sozinha.' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Oi! É o meu primeiro dia. Que alívio encontrar alguém simpático.', expression: 'happy' },
    ],
  },
  ch1_pre_boss: {
    id: 'ch1_pre_boss',
    lines: [
      { speaker: 'O BULLY', text: 'Haha, olha só quem apareceu. A novata. Acha que pertence aqui?' },
      { speaker: 'ALYCE', portrait: 'alyce', text: '...', expression: 'scared' },
      { speaker: 'O BULLY', text: 'Não é sua escola. Nunca vai ser. Vai chorar agora?' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Chega. Não vou deixar você me diminuir mais.', expression: 'angry' },
      { speaker: 'Narrador', text: 'Algo dentro de Alyce se acendeu. Medo virou determinação.' },
    ],
  },
  ch1_post_boss: {
    id: 'ch1_post_boss',
    lines: [
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Eu... consegui.', expression: 'surprised' },
      { speaker: 'Narrador', text: '"Seu valor não é definido pela opinião dos outros."' },
      { speaker: 'Narrador', text: 'Alyce aprendeu algo precioso naquele dia. Ela era mais forte do que imaginava.' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'O próximo capítulo começa agora.', expression: 'happy' },
    ],
  },
  ch1_npc_mural: {
    id: 'ch1_npc_mural',
    lines: [
      { speaker: '[Mural da escola]', text: '"Palavra convence, exemplo arrasta."' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Que frase bonita...', expression: 'normal' },
    ],
  },

  // Chapter 2 - Escola Cidade
  ch2_intro: {
    id: 'ch2_intro',
    lines: [
      { speaker: 'Narrador', text: 'Uma nova escola. Branca, azul, cheia de possibilidades.' },
      { speaker: 'Narrador', text: 'A Escola Cidade era diferente do Colégio Fênix, mas os desafios continuavam.' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Cada lugar novo me ensina algo. Estou pronta.', expression: 'happy' },
    ],
  },
  ch2_npc_biblioteca: {
    id: 'ch2_npc_biblioteca',
    lines: [
      { speaker: 'Bibliotecária', text: 'Os livros aqui guardam segredos incríveis. Leia bastante, jovem.' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Sempre amei ler. Que boa sugestão!', expression: 'happy' },
    ],
  },
  ch2_pre_boss: {
    id: 'ch2_pre_boss',
    lines: [
      { speaker: 'PESSOAS MÁS', text: 'Você ouviu o que ela fez? Mentira pura. Não confia nela.' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Isso é injusto! Estão espalhando mentiras sobre colegas inocentes!', expression: 'angry' },
      { speaker: 'PESSOAS MÁS', text: 'Fique quieta, novata. Não é da sua conta.' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Não. Eu vou proteger quem precisa de proteção.', expression: 'angry' },
    ],
  },
  ch2_post_boss: {
    id: 'ch2_post_boss',
    lines: [
      { speaker: 'Narrador', text: 'CORAGEM desbloqueada!' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Não basta conhecer a verdade. Preciso ter coragem de defendê-la.', expression: 'happy' },
      { speaker: 'Narrador', text: '"Quem conhece seu valor não precisa provar nada para ninguém."' },
    ],
  },
  ch2_npc_amiga: {
    id: 'ch2_npc_amiga',
    lines: [
      { speaker: 'Colega Sofia', text: 'Você foi incrível! Obrigada por falar a verdade quando todos calaram.' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Era o certo a fazer. Sempre.', expression: 'happy' },
    ],
  },

  // Chapter 3 - CPM Bahia 1º Ano
  ch3_intro: {
    id: 'ch3_intro',
    lines: [
      { speaker: 'Narrador', text: 'CPM Bahia. Um mundo completamente novo.' },
      { speaker: 'Narrador', text: 'Uniformes cáqui, boinas azuis, disciplina e companheirismo.' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Que lugar... parece outro universo.', expression: 'surprised' },
      { speaker: 'Narrador', text: 'Aqui, Alyce encontraria amigos para a vida toda.' },
    ],
  },
  ch3_meet_eros: {
    id: 'ch3_meet_eros',
    lines: [
      { speaker: 'EROS', portrait: 'eros', text: 'Ei, novata. Tá perdida? Vem que te mostro o caminho.', expression: 'happy' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Obrigada... mas como sabia que eu estava perdida?', expression: 'surprised' },
      { speaker: 'EROS', portrait: 'eros', text: 'Você estava olhando pro teto com cara de peixe fora d\'água.', expression: 'happy' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Haha! Tá bom, me ajuda então.', expression: 'happy' },
    ],
  },
  ch3_meet_aysha: {
    id: 'ch3_meet_aysha',
    lines: [
      { speaker: 'AYSHA', portrait: 'aysha', text: 'Oi! Sou a Aysha. Vi você chegando e quis vir falar, espero que não se importe!', expression: 'happy' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Claro que não! Sou a Alyce.', expression: 'happy' },
      { speaker: 'AYSHA', portrait: 'aysha', text: 'Que nome lindo! Acho que vamos ser grandes amigas.', expression: 'happy' },
    ],
  },
  ch3_meet_miguel: {
    id: 'ch3_meet_miguel',
    lines: [
      { speaker: 'MIGUEL', portrait: 'miguel', text: 'Fala, turma nova! Sou o Miguel. Se precisar de qualquer coisa, me chama.', expression: 'happy' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Parece que todo mundo aqui é super simpático.', expression: 'happy' },
      { speaker: 'MIGUEL', portrait: 'miguel', text: 'CPM tem isso. A gente cuida um do outro.', expression: 'happy' },
    ],
  },
  ch3_meet_noel: {
    id: 'ch3_meet_noel',
    lines: [
      { speaker: 'NOEL', portrait: 'noel', text: 'Olá. Sou o Noel. Vi que você foi bem no treinamento hoje.', expression: 'normal' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Ah, obrigada! Foi puxado mas valeu.', expression: 'happy' },
      { speaker: 'NOEL', portrait: 'noel', text: 'Você tem potencial. Continue assim.', expression: 'normal' },
    ],
  },
  ch3_meet_rillary: {
    id: 'ch3_meet_rillary',
    lines: [
      { speaker: 'RILLARY', portrait: 'rillary', text: 'HEYYY! Você é a Alyce né?! Já ouvi MUITO falar de você!!', expression: 'happy' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Já?! A notícia correu rápido hein...', expression: 'surprised' },
      { speaker: 'RILLARY', portrait: 'rillary', text: 'Sou a Rillary! Vamos ser amigas, eu decidi!', expression: 'happy' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Haha, ok! Você é divertida!', expression: 'happy' },
    ],
  },
  ch3_festa_aysha: {
    id: 'ch3_festa_aysha',
    lines: [
      { speaker: 'TODOS', text: 'SURPRESA! Feliz aniversário, Aysha!' },
      { speaker: 'AYSHA', portrait: 'aysha', text: 'Não acredito... vocês fizeram isso por mim?', expression: 'surprised' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Claro! Você merece muito!', expression: 'happy' },
      { speaker: 'AYSHA', portrait: 'aysha', text: 'Obrigada, todos vocês são muito especiais pra mim.', expression: 'happy' },
    ],
  },
  ch3_7setembro_alyce: {
    id: 'ch3_7setembro_alyce',
    lines: [
      { speaker: 'Narrador', text: 'Dia 7 de setembro. O desfile estava lindo.' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Papai disse que viria... ficou de vir me ver.', expression: 'sad' },
      { speaker: 'Narrador', text: 'Os minutos passaram. Ele não apareceu.' },
      { speaker: 'ALYCE', portrait: 'alyce', text: '...', expression: 'sad' },
      { speaker: 'Narrador', text: 'Uma lágrima escorregou enquanto o desfile continuava.' },
    ],
  },
  ch3_solidao_pre: {
    id: 'ch3_solidao_pre',
    lines: [
      { speaker: 'Narrador', text: 'Naquela noite, Alyce ficou sozinha.' },
      { speaker: 'Narrador', text: 'O mundo ao redor escureceu devagar.' },
      { speaker: 'SOLIDÃO', text: 'Você está só... sempre esteve. Eles vão embora também.', expression: 'sad' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Não... não é verdade.', expression: 'scared' },
      { speaker: 'SOLIDÃO', text: 'Ninguém fica. Ninguém realmente se importa.' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'CHEGA! Eu não vou aceitar isso!', expression: 'angry' },
    ],
  },
  ch3_solidao_post: {
    id: 'ch3_solidao_post',
    lines: [
      { speaker: 'EROS', portrait: 'eros', text: 'Alyce! Estávamos procurando você!', expression: 'happy' },
      { speaker: 'NOEL', portrait: 'noel', text: 'Você não está sozinha. Nunca esteve.', expression: 'normal' },
      { speaker: 'AYSHA', portrait: 'aysha', text: 'Somos um time. Sempre juntos.', expression: 'happy' },
      { speaker: 'MIGUEL', portrait: 'miguel', text: 'A gente não some, tá? Promessa.', expression: 'happy' },
      { speaker: 'ALYCE', portrait: 'alyce', text: '...Obrigada. Todos vocês.', expression: 'happy' },
      { speaker: 'Narrador', text: 'SUPERAÇÃO desbloqueada!' },
    ],
  },
  ch3_inseguranca_pre: {
    id: 'ch3_inseguranca_pre',
    lines: [
      { speaker: 'Narrador', text: 'Dias depois, Alyce começou a questionar tudo.' },
      { speaker: 'ALYCE_SOMBRA', text: 'Você não é boa o suficiente.' },
      { speaker: 'ALYCE_SOMBRA', text: 'Ninguém realmente gosta de você.' },
      { speaker: 'ALYCE_SOMBRA', text: 'Você não consegue.' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Não... essas são mentiras. MENTIRAS!', expression: 'angry' },
    ],
  },
  ch3_inseguranca_post: {
    id: 'ch3_inseguranca_post',
    lines: [
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Eu... sou suficiente. Do jeito que sou.', expression: 'happy' },
      { speaker: 'Narrador', text: 'CONFIANÇA desbloqueada!' },
      { speaker: 'Narrador', text: '"Às vezes a batalha mais difícil é contra os pensamentos que criamos sobre nós mesmos."' },
    ],
  },
  ch3_praia: {
    id: 'ch3_praia',
    lines: [
      { speaker: 'Narrador', text: 'Praia de Madre de Deus. A turma toda reunida.' },
      { speaker: 'EROS', portrait: 'eros', text: 'Cara, esse pôr do sol é absurdo.', expression: 'happy' },
      { speaker: 'AYSHA', portrait: 'aysha', text: 'Que ano foi esse, hein? Tantas coisas...', expression: 'happy' },
      { speaker: 'RILLARY', portrait: 'rillary', text: 'Mas a gente passou por tudo junto! Isso que importa!', expression: 'happy' },
      { speaker: 'MIGUEL', portrait: 'miguel', text: 'Eu nunca vou esquecer esse ano.', expression: 'happy' },
      { speaker: 'NOEL', portrait: 'noel', text: 'Foi difícil em muitos momentos. Mas valeu cada segundo.', expression: 'normal' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Obrigada. Por tudo. Por estarem aqui.', expression: 'happy' },
      { speaker: 'Narrador', text: '"Nem toda vitória acontece em uma batalha. Algumas acontecem nos momentos que compartilhamos com quem amamos."' },
    ],
  },
  ch3_cadoche: {
    id: 'ch3_cadoche',
    lines: [
      { speaker: 'Narrador', text: 'CADOCHE. O momento de ensinar às crianças menores.' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Venha cá, eu explico de um jeito mais fácil.', expression: 'happy' },
      { speaker: 'Criança', text: 'Uau! Agora entendi! Você é muito boa professora!', expression: 'happy' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Obrigada... acho que aprendi também ensinando.', expression: 'happy' },
      { speaker: 'Narrador', text: '"Quem ensina também aprende."' },
    ],
  },

  // Chapter 4 - CPM 2026
  ch4_intro: {
    id: 'ch4_intro',
    lines: [
      { speaker: 'Narrador', text: '2026. O CPM estava mais bonito do que nunca.' },
      { speaker: 'Narrador', text: 'Mais iluminado. Mais vivo. Como Alyce.' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Este ano será diferente. Sinto que estou pronta para qualquer desafio.', expression: 'happy' },
    ],
  },
  ch4_judo: {
    id: 'ch4_judo',
    lines: [
      { speaker: 'Sensei', text: 'Judô não é apenas força. É equilíbrio, respeito e estratégia.' },
      { speaker: 'EROS', portrait: 'eros', text: 'Ih, Alyce vai chegar lá!', expression: 'happy' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Focada! Vou aprender tudo!', expression: 'happy' },
    ],
  },
  ch4_capoeira: {
    id: 'ch4_capoeira',
    lines: [
      { speaker: 'Mestre', text: 'Capoeira é ginga, é malícia, é arte. Ela mora no seu corpo.' },
      { speaker: 'NOEL', portrait: 'noel', text: 'A Alyce tem jeito. Olha ela aí.', expression: 'normal' },
      { speaker: 'ALYCE', portrait: 'alyce', text: '♪ Capoeira é saber, é poder, é querer... ♪', expression: 'happy' },
    ],
  },
  ch4_festa_miguel: {
    id: 'ch4_festa_miguel',
    lines: [
      { speaker: 'TODOS', text: 'SURPRESA! Feliz aniversário, Miguel!' },
      { speaker: 'MIGUEL', portrait: 'miguel', text: 'Sério?! Brasil? Vocês são demais!', expression: 'surprised' },
      { speaker: 'RILLARY', portrait: 'rillary', text: 'Só pra você, Miguelzinho!', expression: 'happy' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Feliz aniversário, grande amigo.', expression: 'happy' },
    ],
  },
  ch4_alamar: {
    id: 'ch4_alamar',
    lines: [
      { speaker: 'Narrador', text: 'A Cerimônia do Alamar. Um momento histórico.' },
      { speaker: 'Oficial', text: 'ALYCE, por sua dedicação e excelência, você recebe o Alamar.' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Que honra... nunca vou esquecer este momento.', expression: 'surprised' },
      { speaker: 'EROS', portrait: 'eros', text: 'Isso aí! Merecia muito!', expression: 'happy' },
    ],
  },
  ch4_tenente: {
    id: 'ch4_tenente',
    lines: [
      { speaker: 'Narrador', text: 'A Cerimônia de 1º Tenente. Família e amigos presentes.' },
      { speaker: 'Oficial', text: 'A partir de hoje: 1º Tenente ALYCE. Exemplo da Companhia.' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'EXEMPLO DA COMPANHIA...', expression: 'surprised' },
      { speaker: 'Narrador', text: 'Família ao redor. Amigos aplaudindo. Um capítulo glorioso se fechava.' },
    ],
  },
  ch4_pre_boss: {
    id: 'ch4_pre_boss',
    lines: [
      { speaker: 'Narrador', text: 'As Sombras do Passado ressurgiram. Tudo que Alyce havia superado...' },
      { speaker: 'SOMBRAS', text: 'Você acha que chegou longe. Mas ainda somos parte de você.' },
      { speaker: 'SOMBRAS', text: 'O bullying. A solidão. A insegurança. Tudo voltou.' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Vocês... vieram de volta? Desta vez eu estou diferente.', expression: 'angry' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'Tenho meus poderes. Tenho meus amigos. VENHAM!', expression: 'angry' },
    ],
  },
  ch4_post_boss_final: {
    id: 'ch4_post_boss_final',
    lines: [
      { speaker: 'Narrador', text: 'HORIZONTE desbloqueado!' },
      { speaker: 'ALYCE', portrait: 'alyce', text: 'LENDA DO CPM...', expression: 'surprised' },
      { speaker: 'Narrador', text: 'Uma aura azul e dourada envolveu Alyce.' },
      { speaker: 'Narrador', text: 'Cada capítulo teve seus desafios. Cada amizade deixou sua marca.' },
      { speaker: 'Narrador', text: 'E cada memória ajudou a construir quem você se tornou.' },
    ],
  },
};
