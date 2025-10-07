import { create } from "zustand";

type SelectedPersonState = {
  selectedPersonId: number | null;
  setSelectedPersonId: (id: number | null) => void;
};

export const useSelectedPersonStore = create<SelectedPersonState>((set) => ({
  selectedPersonId: null,
  setSelectedPersonId: (id) => set({ selectedPersonId: id }),
}));
