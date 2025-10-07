import { useState } from "react";

export const useDialogHandlers = () => {
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<"cancel" | "submit" | null>(null);

  const openDialog = (action: "cancel" | "submit") => {
    setType(action);
    setOpen(true);
  };

  return {
    open,
    setOpen,
    type,
    openDialog,
  };
};
