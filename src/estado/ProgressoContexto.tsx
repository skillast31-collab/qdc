import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

type Progresso = {
  xpHoje: number;
  xpTotal: number;
  streak: number;
  metaDiaria: number;
  contadorQuestoes: number;
  combo: number;
  metaBatidaHoje: boolean;
};

type ProgressoContextoValor = Progresso & {
  carregado: boolean;
  adicionarXp: (xp: number) => void;
  definirMeta: (meta: number) => void;
  registrarAcerto: (xp: number) => void;
  registrarErro: () => void;
};

const ProgressoInicial: Progresso = {
  xpHoje: 0,
  xpTotal: 0,
  streak: 0,
  metaDiaria: 200,
  contadorQuestoes: 177,
  combo: 0,
  metaBatidaHoje: false,
};

const CHAVE = 'qdc-progresso';

const Contexto = createContext<ProgressoContextoValor | null>(null);

export function ProgressoProvider({ children }: { children: ReactNode }) {
  const [progresso, setProgresso] = useState<Progresso>(ProgressoInicial);
  const [carregado, setCarregado] = useState(false);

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

  function registrarAcerto(xp: number) {
    setProgresso((atual) => {
      const novoXpHoje = atual.xpHoje + xp;
      const bateuMetaAgora = !atual.metaBatidaHoje && novoXpHoje >= atual.metaDiaria;
      return {
        ...atual,
        xpHoje: novoXpHoje,
        xpTotal: atual.xpTotal + xp,
        combo: atual.combo + 1,
        metaBatidaHoje: atual.metaBatidaHoje || bateuMetaAgora,
        streak: bateuMetaAgora ? atual.streak + 1 : atual.streak,
      };
    });
  }

  function registrarErro() {
    setProgresso((atual) => ({
      ...atual,
      combo: 0,
    }));
  }

  return (
    <Contexto.Provider
      value={{ ...progresso, carregado, adicionarXp, definirMeta, registrarAcerto, registrarErro }}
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