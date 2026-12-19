export type Conceito = {
  id: string;
  materia: string;
  sublocal?: string;
  enunciado: string;
  alternativas: {
    letra: 'A' | 'B' | 'C' | 'D';
    texto: string;
    explicacao: string;
  }[];
  gabarito: 'A' | 'B' | 'C' | 'D';
};