// import { $UserRole } from '@/modules/auth/enum'

import { create } from "zustand";

export interface props {
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}

export type State = {
  data: props | null;
  setData: (value: props) => void;
};

export const exampleStore = create<State>((set) => ({
  data: null,
  setData: (value) => set(() => ({ data: value })),
}));
