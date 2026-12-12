import { useStore } from "zustand";
import { createStore } from "zustand/vanilla";
import { useAppContext } from "../context/AppContext.js";

export const createChatStore = () => createStore((set) => ({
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

export function useChatStore(selector) {
  const { chatStore } = useAppContext();
  return useStore(chatStore, selector);
}
