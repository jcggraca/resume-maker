import type { ReactNode } from "react";
import { X } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import messages from "../../i18n/messages";
import { useFormatMessage } from "../../i18n/useFormatMessage";
import styles from "./Modal.module.css";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
}

export default function Modal({ isOpen, onClose, children }: ModalProps) {
  const t = useFormatMessage();
  const dialog = useRef<HTMLDialogElement>(null);

  useLayoutEffect(() => {
    const element = dialog.current;
    if (!isOpen || !element) return;

    element.showModal();
    document.documentElement.style.overflow = "hidden";

    return () => {
      element.close();
      document.documentElement.style.overflow = "";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <dialog
      ref={dialog}
      className={styles.overlay}
      aria-label={t(messages.previewResume)}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
    >
      <div className={styles.backdrop} onClick={onClose} aria-hidden="true" />

      <div className={styles.modal}>
        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label={t(messages.close)}
        >
          <X size={20} />
        </button>
        {children}
      </div>
    </dialog>
  );
}
