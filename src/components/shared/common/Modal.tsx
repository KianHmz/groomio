import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import type { ComponentProps, ReactElement, ReactNode } from "react";

const sizeClasses = {
  sm: "max-w-sm!",
  md: "max-w-md!",
  lg: "max-w-lg!",
  xl: "max-w-xl!",
  "2xl": "max-w-2xl!",
  "3xl": "max-w-3xl!",
  "4xl": "max-w-4xl!",
  full: "max-w-full!",
} as const;
type ModalSize = keyof typeof sizeClasses;

interface ModalProps extends ComponentProps<typeof Dialog> {
  size?: ModalSize;
  triggerBtn?: ReactElement;
  title?: string;
  body?: ReactNode;
  footer?: ReactNode;
}

const Modal = ({
  size = "lg",
  triggerBtn,
  title,
  body,
  footer,
  ...props
}: ModalProps) => {
  return (
    <Dialog {...props}>
      {triggerBtn && <DialogTrigger render={triggerBtn} />}
      <DialogContent
        className={`${sizeClasses[size]} flex flex-col gap-3 overflow-hidden p-1 text-dark-brown bg-cream max-h-[90dvh] sm:max-h-[85dvh]`}
      >
        <DialogHeader className="pt-4 ps-4 shrink-0">
          <DialogTitle className="text-xl font-bold">{title}</DialogTitle>
        </DialogHeader>

        <div className="overflow-y-auto px-3 flex flex-col gap-3 min-h-0 flex-1">
          {body}
        </div>

        {footer && <div className="flex gap-3 m-3 shrink-0">{footer}</div>}
      </DialogContent>
    </Dialog>
  );
};

export default Modal;
