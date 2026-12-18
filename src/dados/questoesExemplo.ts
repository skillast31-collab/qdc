import { Questao } from '../tipos/questao';

export const questoesExemplo: Questao[] = [
  {
    id: 'q1',
    materia: 'Língua Portuguesa',
    tema: 'Crase',
    dificuldade: 'media',
    enunciado: 'Assinale a alternativa em que o uso da crase está correto.',
    alternativas: [
      {
        letra: 'A',
        texto: 'Ele entregou o documento à diretora da escola.',
        explicacao: 'Correta. Há crase porque a preposição "a" se funde com o artigo feminino "a" diante de palavra feminina determinada.',
      },
      {
        letra: 'B',
        texto: 'Ele entregou o documento a diretora da escola.',
        explicacao: 'Errada. Falta o acento grave, pois há a preposição "a" mais o artigo "a".',
      },
      {
        letra: 'C',
        texto: 'Ele entregou o documento à uma diretora da escola.',
        explicacao: 'Errada. A crase não ocorre antes do artigo indefinido "uma".',
      },
      {
        letra: 'D',
        texto: 'Ele entregou o documento à diretora da escola, mas não à professora.',
        explicacao: 'Neste contexto, o "à" antes de "professora" está correto, mas a alternativa A já está integralmente correta.',
      },
    ],
    gabarito: 'A',
    fonte: 'Questão de exemplo — Língua Portuguesa / Crase',
  },
  {
    id: 'q2',
    materia: 'Raciocínio Lógico',
    tema: 'Regra de três',
    dificuldade: 'facil',
    enunciado: 'Se 4 trabalhadores constroem 20 metros de muro em 5 dias, quantos metros 8 trabalhadores constroem em 5 dias, mantendo o mesmo ritmo?',
    alternativas: [
      {
        letra: 'A',
        texto: '20 metros.',
        explicacao: 'Errada. O número de trabalhadores dobrou, então a produção também deve dobrar.',
      },
      {
        letra: 'B',
        texto: '30 metros.',
        explicacao: 'Errada. Não corresponde ao dobro da produção.',
      },
      {
        letra: 'C',
        texto: '40 metros.',
        explicacao: 'Correta. 4 trabalhadores fazem 20 m; 8 trabalhadores fazem o dobro, 40 m.',
      },
      {
        letra: 'D',
        texto: '50 metros.',
        explicacao: 'Errada. Valor maior que o dobro, incompatível com a proporção.',
      },
    ],
    gabarito: 'C',
    fonte: 'Questão de exemplo — Raciocínio Lógico / Regra de três',
  },
  {
    id: 'q3',
    materia: 'Informática',
    tema: 'Atalhos no Windows',
    dificuldade: 'facil',
    enunciado: 'No Windows, qual combinação de teclas abre o Gerenciador de Tarefas diretamente?',
    alternativas: [
      {
        letra: 'A',
        texto: 'Ctrl + Alt + Del',
        explicacao: 'Errada. Abre uma tela de opções de segurança, não o Gerenciador diretamente.',
      },
      {
        letra: 'B',
        texto: 'Ctrl + Shift + Esc',
        explicacao: 'Correta. Atalho que abre o Gerenciador de Tarefas diretamente.',
      },
      {
        letra: 'C',
        texto: 'Alt + F4',
        explicacao: 'Errada. Fecha a janela em uso ou abre a tela de desligamento.',
      },
      {
        letra: 'D',
        texto: 'Win + D',
        explicacao: 'Errada. Mostra a área de trabalho.',
      },
    ],
    gabarito: 'B',
    fonte: 'Questão de exemplo — Informática / Windows',
  },
  {
    id: 'q4',
    materia: 'Direito Administrativo',
    tema: 'Princípios da Administração Pública',
    dificuldade: 'media',
    enunciado: 'O princípio da administração pública que determina que o gestor deve agir conforme a lei, sem privilégios ou preferências pessoais, é chamado de:',
    alternativas: [
      {
        letra: 'A',
        texto: 'Princípio da moralidade.',
        explicacao: 'Errada. A moralidade está ligada à ética, à boa-fé e à honestidade, não apenas à obediência à lei.',
      },
      {
        letra: 'B',
        texto: 'Princípio da legalidade.',
        explicacao: 'Correta. Pela legalidade, a Administração só pode fazer o que a lei permite.',
      },
      {
        letra: 'C',
        texto: 'Princípio da impessoalidade.',
        explicacao: 'Errada. A impessoalidade trata da ausência de favoritismo e da finalidade pública, mas o enunciado destaca agir conforme a lei.',
      },
      {
        letra: 'D',
        texto: 'Princípio da publicidade.',
        explicacao: 'Errada. A publicidade trata da transparência dos atos administrativos.',
      },
    ],
    gabarito: 'B',
    fonte: 'Questão de exemplo — Direito Administrativo / Princípios',
  },
  {
    id: 'q5',
    materia: 'Língua Portuguesa',
    tema: 'Interpretação de texto',
    dificuldade: 'dificil',
    enunciado: 'Leia o trecho: "A tecnologia aproximou pessoas distantes, mas não impediu que pessoas próximas se afastassem." A ideia central do trecho é:',
    alternativas: [
      {
        letra: 'A',
        texto: 'A tecnologia sempre afasta as pessoas.',
        explicacao: 'Errada. O texto reconhece a aproximação, mas aponta uma consequência negativa, sem dizer que é regra absoluta.',
      },
      {
        letra: 'B',
        texto: 'A tecnologia tem efeitos contraditórios nas relações humanas.',
        explicacao: 'Correta. O "mas" contrapõe aproximação e afastamento, mostrando efeitos opostos.',
      },
      {
        letra: 'C',
        texto: 'A tecnologia não influencia as relações humanas.',
        explicacao: 'Errada. O texto afirma justamente que influencia.',
      },
      {
        letra: 'D',
        texto: 'As pessoas próximas evitam a tecnologia.',
        explicacao: 'Errada. O texto não trata de recusa à tecnologia.',
      },
    ],
    gabarito: 'B',
    fonte: 'Questão de exemplo — Língua Portuguesa / Interpretação',
  },
  {
    id: 'q6',
    materia: 'Matemática',
    tema: 'Porcentagem',
    dificuldade: 'facil',
    enunciado: 'Um produto custa R$ 200,00 e recebe um desconto de 15%. Qual é o novo preço?',
    alternativas: [
      {
        letra: 'A',
        texto: 'R$ 170,00',
        explicacao: 'Correta. 15% de 200 é 30; 200 − 30 = 170.',
      },
      {
        letra: 'B',
        texto: 'R$ 185,00',
        explicacao: 'Errada. Seria desconto de 7,5%.',
      },
      {
        letra: 'C',
        texto: 'R$ 160,00',
        explicacao: 'Errada. Seria desconto de 20%.',
      },
      {
        letra: 'D',
        texto: 'R$ 150,00',
        explicacao: 'Errada. Seria desconto de 25%.',
      },
    ],
    gabarito: 'A',
    fonte: 'Questão de exemplo — Matemática / Porcentagem',
  },
  {
    id: 'q7',
    materia: 'História',
    tema: 'Brasil Colônia',
    dificuldade: 'media',
    enunciado: 'A economia açucareira no Brasil Colônia organizou-se principalmente em torno de:',
    alternativas: [
      {
        letra: 'A',
        texto: 'Pequenas propriedades familiares e trabalho assalariado.',
        explicacao: 'Errada. Predominaram latifúndios e trabalho escravizado.',
      },
      {
        letra: 'B',
        texto: 'Latifúndios monocultores e trabalho escravizado.',
        explicacao: 'Correta. Foi o modelo do engenho: grande propriedade, monocultura e mão de obra escrava.',
      },
      {
        letra: 'C',
        texto: 'Cooperativas de trabalhadores livres.',
        explicacao: 'Errada. Não havia esse modelo no período.',
      },
      {
        letra: 'D',
        texto: 'Indústrias de transformação no litoral.',
        explicacao: 'Errada. A industrialização no Brasil é muito posterior.',
      },
    ],
    gabarito: 'B',
    fonte: 'Questão de exemplo — História / Brasil Colônia',
  },
  {
    id: 'q8',
    materia: 'Geografia',
    tema: 'Biomas',
    dificuldade: 'media',
    enunciado: 'Qual bioma brasileiro é marcado por vegetação adaptada à seca, com cactos e arbustos espinhosos?',
    alternativas: [
      {
        letra: 'A',
        texto: 'Amazônia.',
        explicacao: 'Errada. É floresta tropical úmida.',
      },
      {
        letra: 'B',
        texto: 'Cerrado.',
        explicacao: 'Errada. Tem árvores retorcidas e vegetação de savana, mas não é o bioma mais associado a cactos.',
      },
      {
        letra: 'C',
        texto: 'Caatinga.',
        explicacao: 'Correta. A Caatinga é o bioma semiárido do Nordeste, com vegetação xerófila.',
      },
      {
        letra: 'D',
        texto: 'Pampa.',
        explicacao: 'Errada. Predominam campos no Sul.',
      },
    ],
    gabarito: 'C',
    fonte: 'Questão de exemplo — Geografia / Biomas',
  },
  {
    id: 'q9',
    materia: 'Língua Portuguesa',
    tema: 'Concordância verbal',
    dificuldade: 'dificil',
    enunciado: 'Assinale a alternativa em que a concordância verbal está correta.',
    alternativas: [
      {
        letra: 'A',
        texto: 'Fazem dois anos que ele não estuda.',
        explicacao: 'Errada. O verbo "fazer" indicando tempo decorrido é impessoal e fica no singular: "Faz dois anos".',
      },
      {
        letra: 'B',
        texto: 'Faz dois anos que ele não estuda.',
        explicacao: 'Correta. "Fazer" no sentido de tempo decorrido não vai para o plural.',
      },
      {
        letra: 'C',
        texto: 'Fazem dois anos que ele não estuda, mas fazem dois meses que ele voltou.',
        explicacao: 'Errada. Ambos os usos de "fazer" com tempo decorrido devem ficar no singular.',
      },
      {
        letra: 'D',
        texto: 'Faz dois anos que ele não estuda, mas fazem dois meses que ele voltou.',
        explicacao: 'Errada. A segunda oração usa "fazem" indevidamente para tempo decorrido.',
      },
    ],
    gabarito: 'B',
    fonte: 'Questão de exemplo — Língua Portuguesa / Concordância',
  },
  {
    id: 'q10',
    materia: 'Direito Constitucional',
    tema: 'Direitos fundamentais',
    dificuldade: 'dificil',
    enunciado: 'Sobre os direitos e garantias fundamentais previstos na Constituição Federal de 1988, é correto afirmar que:',
    alternativas: [
      {
        letra: 'A',
        texto: 'São absolutos e não admitem qualquer restrição.',
        explicacao: 'Errada. Não são absolutos; podem ser relativizados em situações específicas, como no estado de defesa.',
      },
      {
        letra: 'B',
        texto: 'Aplicam-se apenas aos brasileiros natos.',
        explicacao: 'Errada. A Constituição estende direitos a brasileiros e estrangeiros residentes no país.',
      },
      {
        letra: 'C',
        texto: 'Podem ser limitados em situações excepcionais previstas na própria Constituição.',
        explicacao: 'Correta. Em situações como estado de defesa e estado de sítio, alguns direitos podem sofrer restrições constitucionalmente previstas.',
      },
      {
        letra: 'D',
        texto: 'Não se aplicam às relações privadas.',
        explicacao: 'Errada. A eficácia horizontal dos direitos fundamentais reconhece aplicação também nas relações entre particulares.',
      },
    ],
    gabarito: 'C',
    fonte: 'Questão de exemplo — Direito Constitucional / Direitos fundamentais',
  },
];