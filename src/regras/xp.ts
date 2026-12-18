import { Questao } from '../tipos/questao';

const XP_BASE: Record<Questao['dificuldade'], number> = {
  facil: 10,
  media: 15,
  dificil: 25,
  insana: 40,
};

const BONUS_ACERTO: Record<Questao['dificuldade'], number> = {
  facil: 5,
  media: 10,
  dificil: 15,
  insana: 25,
};

export function calcularXpQuestao(dificuldade: Questao['dificuldade'], acertou: boolean): number {
  if (!acertou) return 0;
  return XP_BASE[dificuldade] + BONUS_ACERTO[dificuldade];
}