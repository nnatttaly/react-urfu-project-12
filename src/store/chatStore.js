import { create } from "zustand";

export const useChatStore = create((set) => ({
  currentChannelId: null,
  modalType: null,
  modalChannelId: null,
  setCurrentChannelId: (currentChannelId) => set({ currentChannelId }),
  setModal: (modalType, modalChannelId = null) => set({ modalType, modalChannelId }),
  resetChat: () => set({
    currentChannelId: null,
    modalType: null,
    modalChannelId: null,
  }),
}));
