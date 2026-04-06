import { create } from "zustand";

type RideFlowStep =
  | "idle"
  | "searching"
  | "selecting_driver"
  | "confirming"
  | "paying"
  | "completed"
  | "error";

interface RideFlowStore {
  step: RideFlowStep;
  errorMessage: string | null;
  setStep: (step: RideFlowStep) => void;
  setError: (message: string) => void;
  reset: () => void;
}

export const useRideFlowStore = create<RideFlowStore>((set) => ({
  step: "idle",
  errorMessage: null,
  setStep: (step: RideFlowStep) => set(() => ({ step, errorMessage: null })),
  setError: (message: string) =>
    set(() => ({ step: "error", errorMessage: message })),
  reset: () => set(() => ({ step: "idle", errorMessage: null })),
}));
