import ErrorBoundary from "../../ErrorBoundary";
import messages from "../../i18n/messages";
import { useFormatMessage } from "../../i18n/useFormatMessage";
import Modal from "../Modal/Modal";
import PreviewContent from "./PreviewContent";

interface PreviewProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Preview({ isOpen, onClose }: PreviewProps) {
  const t = useFormatMessage();

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ErrorBoundary fallback={<p role="alert">{t(messages.previewError)}</p>}>
        <PreviewContent zoomable />
      </ErrorBoundary>
    </Modal>
  );
}
