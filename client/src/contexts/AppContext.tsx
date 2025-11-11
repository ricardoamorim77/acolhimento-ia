import React, { createContext, useContext, useState, useCallback, useEffect } from "react";

export interface BibleVerse {
  id: string;
  reference: string;
  text: string;
  reflection: string;
  date: Date;
  isFavorite: boolean;
}

export interface DailyReflection {
  id: string;
  date: Date;
  verse: BibleVerse;
  reflection: string;
  theme: string;
}

interface AppContextType {
  dailyVerse: BibleVerse | null;
  dailyReflection: DailyReflection | null;
  favoriteVerses: BibleVerse[];
  addFavoriteVerse: (verse: BibleVerse) => void;
  removeFavoriteVerse: (verseId: string) => void;
  setDailyVerse: (verse: BibleVerse) => void;
  setDailyReflection: (reflection: DailyReflection) => void;
  loadFavorites: () => void;
  notificationEnabled: boolean;
  setNotificationEnabled: (enabled: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Banco de versículos para demonstração
const BIBLE_VERSES: BibleVerse[] = [
  {
    id: "1",
    reference: "Mateus 11:28",
    text: "Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.",
    reflection: "Quando sentimos o peso das preocupações, Jesus nos convida a trazer nossos fardos a Ele. Ele promete alívio e descanso para nossas almas.",
    date: new Date(),
    isFavorite: false,
  },
  {
    id: "2",
    reference: "Filipenses 4:6-7",
    text: "Não estejais ansiosos de coisa alguma; em tudo, porém, sejam conhecidas, diante de Deus, as vossas petições, pela oração e pela súplica, com ações de graças.",
    reflection: "A ansiedade é vencida pela oração e gratidão. Quando levamos nossas preocupações a Deus com um coração grato, Ele nos oferece paz que ultrapassa todo entendimento.",
    date: new Date(),
    isFavorite: false,
  },
  {
    id: "3",
    reference: "Salmos 23:4",
    text: "Ainda que eu ande pelo vale da sombra da morte, não temerei mal algum, porque tu estás comigo.",
    reflection: "Mesmo nos momentos mais escuros, a presença de Deus nos acompanha. Sua proteção nos dá coragem para enfrentar qualquer desafio.",
    date: new Date(),
    isFavorite: false,
  },
  {
    id: "4",
    reference: "Provérbios 3:5-6",
    text: "Confia no Senhor de todo o teu coração e não te estribes no teu próprio entendimento.",
    reflection: "Confiar em Deus significa deixar de lado nossa necessidade de controlar tudo. Quando entregamos nossas vidas a Ele, encontramos direção e propósito.",
    date: new Date(),
    isFavorite: false,
  },
  {
    id: "5",
    reference: "2 Timóteo 1:7",
    text: "Porque Deus não nos deu espírito de covardia, mas de poder, de amor e de bom senso.",
    reflection: "Somos chamados a viver com coragem, amor e sabedoria. O medo não vem de Deus, mas a força para superá-lo sim.",
    date: new Date(),
    isFavorite: false,
  },
  {
    id: "6",
    reference: "Jeremias 29:11",
    text: "Porque eu bem sei os pensamentos que tenho a vosso respeito, diz o Senhor; pensamentos de paz, e não de mal, para vos dar um futuro e uma esperança.",
    reflection: "Deus tem planos de bem para nossas vidas. Mesmo quando não compreendemos o presente, podemos confiar que Ele trabalha para nosso bem eterno.",
    date: new Date(),
    isFavorite: false,
  },
];

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [dailyVerse, setDailyVerseState] = useState<BibleVerse | null>(null);
  const [dailyReflection, setDailyReflectionState] = useState<DailyReflection | null>(null);
  const [favoriteVerses, setFavoriteVerses] = useState<BibleVerse[]>([]);
  const [notificationEnabled, setNotificationEnabled] = useState(true);

  // Carregar versículo do dia ao iniciar
  useEffect(() => {
    loadDailyVerse();
    loadFavoritesFromStorage();
  }, []);

  const loadDailyVerse = useCallback(() => {
    const today = new Date().toDateString();
    const stored = localStorage.getItem("acolhimento_daily_verse_date");

    if (stored !== today) {
      const randomVerse = BIBLE_VERSES[Math.floor(Math.random() * BIBLE_VERSES.length)];
      setDailyVerseState(randomVerse);
      localStorage.setItem("acolhimento_daily_verse", JSON.stringify(randomVerse));
      localStorage.setItem("acolhimento_daily_verse_date", today);

      // Criar reflexão diária
      const reflection: DailyReflection = {
        id: Date.now().toString(),
        date: new Date(),
        verse: randomVerse,
        reflection: randomVerse.reflection,
        theme: "Reflexão Espiritual",
      };
      setDailyReflectionState(reflection);
      localStorage.setItem("acolhimento_daily_reflection", JSON.stringify(reflection));
    } else {
      const stored = localStorage.getItem("acolhimento_daily_verse");
      if (stored) {
        setDailyVerseState(JSON.parse(stored));
      }
      const storedReflection = localStorage.getItem("acolhimento_daily_reflection");
      if (storedReflection) {
        setDailyReflectionState(JSON.parse(storedReflection));
      }
    }
  }, []);

  const loadFavoritesFromStorage = useCallback(() => {
    try {
      const stored = localStorage.getItem("acolhimento_favorite_verses");
      if (stored) {
        setFavoriteVerses(JSON.parse(stored));
      }
    } catch (error) {
      console.error("Erro ao carregar favoritos:", error);
    }
  }, []);

  const loadFavorites = useCallback(() => {
    loadFavoritesFromStorage();
  }, [loadFavoritesFromStorage]);

  const addFavoriteVerse = useCallback(
    (verse: BibleVerse) => {
      const updated = [...favoriteVerses, { ...verse, isFavorite: true }];
      setFavoriteVerses(updated);
      localStorage.setItem("acolhimento_favorite_verses", JSON.stringify(updated));
    },
    [favoriteVerses]
  );

  const removeFavoriteVerse = useCallback(
    (verseId: string) => {
      const updated = favoriteVerses.filter((v) => v.id !== verseId);
      setFavoriteVerses(updated);
      localStorage.setItem("acolhimento_favorite_verses", JSON.stringify(updated));
    },
    [favoriteVerses]
  );

  const setDailyVerse = useCallback((verse: BibleVerse) => {
    setDailyVerseState(verse);
    localStorage.setItem("acolhimento_daily_verse", JSON.stringify(verse));
  }, []);

  const setDailyReflection = useCallback((reflection: DailyReflection) => {
    setDailyReflectionState(reflection);
    localStorage.setItem("acolhimento_daily_reflection", JSON.stringify(reflection));
  }, []);

  return (
    <AppContext.Provider
      value={{
        dailyVerse,
        dailyReflection,
        favoriteVerses,
        addFavoriteVerse,
        removeFavoriteVerse,
        setDailyVerse,
        setDailyReflection,
        loadFavorites,
        notificationEnabled,
        setNotificationEnabled,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp deve ser usado dentro de AppProvider");
  }
  return context;
}
