import { lazy, useState, useTransition } from "react";
import messages from "../../i18n/messages";
import { useFormatMessage } from "../../i18n/useFormatMessage";
import { useIsWide } from "../../utils/useMediaQuery";
import Button from "../ui/Button/Button";

const loadPreview = () => import("./Preview");
const LazyPreview = lazy(loadPreview);

export default function PreviewButton() {
  const t = useFormatMessage();
  const isWide = useIsWide();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [isLoading, startLoading] = useTransition();

  const handleOpen = () => {
    startLoading(() => setIsModalOpen(true));
  };

  const handleMouseEnter = () => {
    loadPreview();
  };

  if (isWide) return null;

  return (
    <section id="preview">
      <Button
        variant="secondary"
        onClick={handleOpen}
        onMouseEnter={handleMouseEnter}
        aria-disabled={isLoading}
      >
        {t(isLoading ? messages.loading : messages.previewResume)}
      </Button>

      {isModalOpen && (
        <LazyPreview
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </section>
  );
}
