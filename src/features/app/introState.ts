import { create } from 'zustand';

interface IntroState {
  introConcluida: boolean;
  marcarIntroConcluida: () => void;
}

export const useIntroStore = create<IntroState>((set) => ({
  introConcluida: false,
  marcarIntroConcluida: () => set({ introConcluida: true }),
}));
