import { Conceito } from '../tipos/conceito';

const XP_CONCEITO: Record<Conceito['dificuldade'], number> = {
  facil: 6,
  media: 9,
  dificil: 13,
};

export function calcularXpConceito(dificuldade: Conceito['dificuldade'], acertou: boolean): number {
  if (!acertou) return 0;
  return XP_CONCEITO[dificuldade];
}