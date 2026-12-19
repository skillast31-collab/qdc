export type Nivel = {
  nome: string;
  xpMinimo: number;
};

export const NIVEIS: Nivel[] = [
  { nome: 'Iniciante', xpMinimo: 0 },
  { nome: 'Estudante', xpMinimo: 500 },
  { nome: 'Dedicado', xpMinimo: 1500 },
  { nome: 'Avançado', xpMinimo: 3500 },
  { nome: 'Experiente', xpMinimo: 7000 },
  { nome: 'Especialista', xpMinimo: 12000 },
  { nome: 'Mestre', xpMinimo: 20000 },
];

export function nivelPorXp(xpTotal: number): Nivel {
  let atual = NIVEIS[0];
  for (const nivel of NIVEIS) {
    if (xpTotal >= nivel.xpMinimo) {
      atual = nivel;
    }
  }
  return atual;
}