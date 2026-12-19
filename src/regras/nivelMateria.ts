export function nivelMateria(acertos: number): number {
  if (acertos >= 40) return 3;
  if (acertos >= 15) return 2;
  return 1;
}

export function progressoNivelMateria(acertos: number): { nivel: number; atual: number; proximo: number | null } {
  if (acertos < 15) {
    return { nivel: 1, atual: acertos, proximo: 15 };
  }
  if (acertos < 40) {
    return { nivel: 2, atual: acertos, proximo: 40 };
  }
  return { nivel: 3, atual: acertos, proximo: null };
}