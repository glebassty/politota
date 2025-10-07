import * as AlertDialog from "@radix-ui/react-alert-dialog";
import { Button } from "../Button/Button";
import { useTranslations } from "next-intl";

export type ConfirmDialogProps = {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
  message: string;
};

export const ConfirmDialog = ({
  open,
  onConfirm,
  onCancel,
  message,
}: ConfirmDialogProps) => {
  const t = useTranslations("ConfirmDialog");

  return (
    <AlertDialog.Root open={open} onOpenChange={onCancel}>
      <AlertDialog.Portal>
        <AlertDialog.Overlay className="bg-foreground/20 fixed inset-0" />
        <AlertDialog.Content className="font-roboto text-foreground bg-popover fixed top-1/2 left-1/2 w-[90%] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg p-6 shadow-lg">
          <AlertDialog.Title className="mb-2 text-lg font-bold">
            {t("title")}
          </AlertDialog.Title>

          <AlertDialog.Description className="mb-4 text-sm">
            {message}
          </AlertDialog.Description>

          <div className="flex justify-end gap-4">
            <AlertDialog.Cancel asChild>
              <Button variant="secondary" className="w-full sm:w-auto">
                {t("cancel")}
              </Button>
            </AlertDialog.Cancel>
            <AlertDialog.Action onClick={onConfirm} asChild>
              <Button variant="primary" className="w-full sm:w-auto">
                {t("ok")}
              </Button>
            </AlertDialog.Action>
          </div>
        </AlertDialog.Content>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
};
