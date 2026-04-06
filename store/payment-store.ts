import { create } from "zustand";

type PaymentStatus = "idle" | "processing" | "success" | "error";

interface PaymentStore {
  status: PaymentStatus;
  errorMessage: string | null;
  setProcessing: () => void;
  setSuccess: () => void;
  setError: (message: string) => void;
  reset: () => void;
}

export const usePaymentStore = create<PaymentStore>((set) => ({
  status: "idle",
  errorMessage: null,
  setProcessing: () =>
    set(() => ({ status: "processing", errorMessage: null })),
  setSuccess: () => set(() => ({ status: "success", errorMessage: null })),
  setError: (message: string) =>
    set(() => ({ status: "error", errorMessage: message })),
  reset: () => set(() => ({ status: "idle", errorMessage: null })),
}));
