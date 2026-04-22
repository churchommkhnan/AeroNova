import { create } from "zustand";

type BookingState = {
  step: number;
  travelers: number;
  travelClass: "Economy" | "Business" | "First";
  setStep: (step: number) => void;
};

export const useBookingStore = create<BookingState>((set) => ({
  step: 1,
  travelers: 1,
  travelClass: "Economy",
  setStep: (step) => set({ step }),
}));
