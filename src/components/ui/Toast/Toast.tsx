"use client";

import * as Toast from "@radix-ui/react-toast";
import { create } from "zustand";
import { type ReactNode } from "react";

type ToastState = {
  open: boolean;
  title: string;
  description: string;
  show: (title: string, description: string) => void;
  close: () => void;
};

const useToastStore = create<ToastState>((set) => ({
  open: false,
  title: "",
  description: "",
  show: (title, description) => set({ open: true, title, description }),
  close: () => set({ open: false }),
}));

export const useToast = () => {
  const show = useToastStore((state) => state.show);
  return show;
};

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const { open, title, description, close } = useToastStore();

  return (
    <Toast.Provider swipeDirection="right">
      {children}
      <Toast.Root
        className="bg-popover text-popover-foreground fixed right-4 bottom-4 z-50 rounded-lg px-4 py-3 shadow-lg"
        open={open}
        onOpenChange={close}
      >
        <Toast.Title className="font-bold">{title}</Toast.Title>
        <Toast.Description className="text-muted-foreground mt-1 text-sm">
          {description}
        </Toast.Description>
      </Toast.Root>
      <Toast.Viewport className="fixed right-0 bottom-0 flex flex-col p-4" />
    </Toast.Provider>
  );
};
