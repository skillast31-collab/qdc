import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { nivelPorXp } from '../regras/niveis';

type Progresso = {
  xpHoje: number;
  xpTotal: number;
  streak: number;
  metaDiaria: number;
  contadorQuestoes: number;
  combo: number;
  metaBatidaHoje: boolean;
  nivelAtual: string;
  acertosPorMateria: Record<string, number>;
};

type ProgressoContextoValor = Progresso & {
  carregado: boolean;
  adicionarXp: (xp: number) => void;
  definirMeta: (meta: number) => void;
  registrarAcerto: (xp: number, materia?: string) => void;
  registrarErro: () => void;
  limparNivelUpPendente: () => void;
  nivelUpPendente: boolean;
};

const ProgressoInicial: Progresso = {
  xpHoje: 0,
  xpTotal: 0,
  streak: 0,
  metaDiaria: 200,
  contadorQuestoes: 177,
  combo: 0,
  metaBatidaHoje: false,
  nivelAtual: 'Iniciante',
  acertosPorMateria: {},
};

const CHAVE = 'qdc-progresso';

const Contexto = createContext<ProgressoContextoValor | null>(null);

export function ProgressoProvider({ children }: { children: ReactNode }) {
  const [progresso, setProgresso] = useState<Progresso>(ProgressoInicial);
  const [carregado, setCarregado] = useState(false);
  const [nivelUpPendente, setNivelUpPendente] = useState(false);

  useEffect(() => {
    async function carregar() {
      try {
        const salvo = await AsyncStorage.getItem(CHAVE);
        if (salvo) {
          const dados = JSON.parse(salvo) as Partial<Progresso>;
          setProgresso({ ...ProgressoInicial, ...dados });
        }
      } catch (erro: unknown) {
        console.log('Erro ao carregar progresso:', erro);
      } finally {
        setCarregado(true);
      }
    }
    carregar();
  }, []);

  useEffect(() => {
    if (!carregado) return;
    AsyncStorage.setItem(CHAVE, JSON.stringify(progresso)).catch((erro: unknown) =>
      console.log('Erro ao salvar progresso:', erro)
    );
  }, [progresso, carregado]);

  function adicionarXp(xp: number) {
    setProgresso((atual) => ({
      ...atual,
      xpHoje: atual.xpHoje + xp,
      xpTotal: atual.xpTotal + xp,
    }));
  }

  function definirMeta(meta: number) {
    setProgresso((atual) => ({ ...atual, metaDiaria: meta }));
  }

  function registrarAcerto(xp: number, materia?: string) {
    setProgresso((atual) => {
      const novoXpHoje = atual.xpHoje + xp;
      const novoXpTotal = atual.xpTotal + xp;
      const bateuMetaAgora = !atual.metaBatidaHoje && novoXpHoje >= atual.metaDiaria;
      const nivelAntes = nivelPorXp(atual.xpTotal);
      const nivelDepois = nivelPorXp(novoXpTotal);
      const subiuNivel = nivelAntes.nome !== nivelDepois.nome;

      if (subiuNivel) {
        setNivelUpPendente(true);
      }

      const acertosPorMateria = { ...atual.acertosPorMateria };
      if (materia) {
        acertosPorMateria[materia] = (acertosPorMateria[materia] ?? 0) + 1;
      }

      return {
        ...atual,
        xpHoje: novoXpHoje,
        xpTotal: novoXpTotal,
        combo: atual.combo + 1,
        metaBatidaHoje: atual.metaBatidaHoje || bateuMetaAgora,
        streak: bateuMetaAgora ? atual.streak + 1 : atual.streak,
        nivelAtual: nivelDepois.nome,
        acertosPorMateria,
      };
    });
  }

  function registrarErro() {
    setProgresso((atual) => ({
      ...atual,
      combo: 0,
    }));
  }

  function limparNivelUpPendente() {
    setNivelUpPendente(false);
  }

  return (
    <Contexto.Provider
      value={{
        ...progresso,
        carregado,
        adicionarXp,
        definirMeta,
        registrarAcerto,
        registrarErro,
        nivelUpPendente,
        limparNivelUpPendente,
      }}
    >
      {children}
    </Contexto.Provider>
  );
}

export function useProgresso() {
  const valor = useContext(Contexto);
  if (!valor) {
    throw new Error('useProgresso precisa estar dentro de ProgressoProvider.');
  }
  return valor;
}