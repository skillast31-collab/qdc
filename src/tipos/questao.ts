export type Alternativa = {
  letra: 'A' | 'B' | 'C' | 'D';
  texto: string;
  explicacao: string;
};

export type Questao = {
  id: string;
  materia: string;
  tema: string;
  dificuldade: 'facil' | 'media' | 'dificil' | 'insana';
  enunciado: string;
  alternativas: Alternativa[];
  gabarito: 'A' | 'B' | 'C' | 'D';
  fonte: string;
};