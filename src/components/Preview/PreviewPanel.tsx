import { Download } from "lucide-react";
import { lazy, Suspense, useState } from "react";
import ErrorBoundary from "../../ErrorBoundary";
import messages from "../../i18n/messages";
import { useFormatMessage } from "../../i18n/useFormatMessage";
import { useIsWide } from "../../utils/useMediaQuery";
import Button from "../ui/Button/Button";
import styles from "./Preview.module.css";

const PreviewContent = lazy(() => import("./PreviewContent"));
const Preview = lazy(() => import("./Preview"));

export default function PreviewPanel() {
  const t = useFormatMessage();
  const [isExpanded, setIsExpanded] = useState(false);

  if (!useIsWide()) return null;

  return (
    <aside className={styles.panel} aria-label={t(messages.livePreview)}>
      <ErrorBoundary fallback={<p role="alert">{t(messages.previewError)}</p>}>
        <Suspense
          fallback={
            <>
              <div className={styles.toolbar}>
                <Button variant="secondary" disabled>
                  <Download size={16} aria-hidden="true" />
                  {t(messages.loading)}
                </Button>
              </div>
              <div className={styles.viewer} />
            </>
          }
        >
          <PreviewContent onExpand={() => setIsExpanded(true)} />
        </Suspense>
        <Suspense fallback={null}>
          {isExpanded && (
            <Preview isOpen onClose={() => setIsExpanded(false)} />
          )}
        </Suspense>
      </ErrorBoundary>
    </aside>
  );
}
