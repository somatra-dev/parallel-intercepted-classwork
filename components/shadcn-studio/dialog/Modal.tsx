"use client";

import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface ModalProps {
  children: React.ReactNode;
  title?: string;
}

const Modal = ({ children, title }: ModalProps) => {
  const router = useRouter();

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      router.back();
    }
  };

  return (
    <Dialog defaultOpen onOpenChange={handleOpenChange}>
      <DialogContent className="gap-0 p-0 sm:max-h-[min(600px,80vh)] sm:max-w-md overflow-hidden">
        <DialogHeader className="contents space-y-0 text-left">
          {title && (
            <DialogTitle className="border-b px-6 py-4">{title}</DialogTitle>
          )}
          {children}
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
};

export default Modal;
