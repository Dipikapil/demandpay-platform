// store/callStore.ts
import { create } from 'zustand';

interface CallStore {
  // existing
  shouldSendMessage: boolean;
  setShouldSendMessage: (value: boolean) => void;
  triggerSendMessage: () => void;

  // new payment alert logic
  showPaymentButton: boolean;
  setShowPaymentButton: (value: boolean) => void;
}

export const useCallStore = create<CallStore>((set) => ({
  // existing
  shouldSendMessage: false,
  setShouldSendMessage: (value) => set({ shouldSendMessage: value }),
  triggerSendMessage: () => set({ shouldSendMessage: true }),

  // new
  showPaymentButton: false,
  setShowPaymentButton: (value) => set({ showPaymentButton: value }),
}));
