import { create } from 'zustand';

export type CursorVariant = 'default' | 'hover' | 'view';

interface ExperienceState {
  /** True once the preloader has lifted. Gates hero camera drift and scroll. */
  entered: boolean;
  setEntered: (entered: boolean) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  cursorVariant: CursorVariant;
  cursorLabel: string;
  setCursor: (variant: CursorVariant, label?: string) => void;
  resetCursor: () => void;
  /** Preselects a session in the reservation form (e.g. from a Circle CTA). */
  interest: string | null;
  setInterest: (interest: string | null) => void;
}

export const useExperience = create<ExperienceState>((set) => ({
  entered: false,
  setEntered: (entered) => set({ entered }),
  menuOpen: false,
  setMenuOpen: (menuOpen) => set({ menuOpen }),
  cursorVariant: 'default',
  cursorLabel: '',
  setCursor: (cursorVariant, cursorLabel = '') => set({ cursorVariant, cursorLabel }),
  resetCursor: () => set({ cursorVariant: 'default', cursorLabel: '' }),
  interest: null,
  setInterest: (interest) => set({ interest }),
}));
