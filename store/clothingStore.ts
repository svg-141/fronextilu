import { create } from 'zustand';

interface ClothingState {
  color: string;
  texture: string | null;
  rotation: boolean;
  setColor: (color: string) => void;
  setTexture: (texture: string | null) => void;
  setRotation: (rotation: boolean) => void;
  resetCustomization: () => void;
}

const DEFAULT_STATE = {
  color: '#3B82F6',
  texture: null,
  rotation: false,
};

export const useClothingStore = create<ClothingState>((set) => ({
  ...DEFAULT_STATE,
  setColor: (color) => set({ color }),
  setTexture: (texture) => set({ texture }),
  setRotation: (rotation) => set({ rotation }),
  resetCustomization: () => set(DEFAULT_STATE),
}));
