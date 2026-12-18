import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

type Progresso = {
  xpHoje: number;
  xpTotal: number;
  streak: number;
  metaDiaria: number;
  contadorQuestoes: number;
};

type ProgressoContextoValor = Progresso & {
  carregado: boolean;
  adicionarXp: (xp: number) => void;
  definirMeta: (meta: number) => void;
};

const ProgressoInicial: Progresso = {
  xpHoje: 0,
  xpTotal: 0,
  streak: 0,
  metaDiaria: 200,
  contadorQuestoes: 177,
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
      } catch (erro) {
        console.log('Erro ao carregar progresso:', erro);
      } finally {
        setCarregado(true);
      }
    }
    carregar();
  }, []);

  useEffect(() => {
    if (!carregado) return;
    AsyncStorage.setItem(CHAVE, JSON.stringify(progresso)).catch((erro) =>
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

  return (
    <Contexto.Provider value={{ ...progresso, carregado, adicionarXp, definirMeta }}>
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