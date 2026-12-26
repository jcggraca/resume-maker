import { Download, Maximize2, ZoomIn, ZoomOut } from "lucide-react";
import { useLayoutEffect, useRef, useState } from "react";
import messages from "../../i18n/messages";
import { useFormatMessage } from "../../i18n/useFormatMessage";
import { downloadBlob } from "../../utils/download";
import { resumeFileName } from "../../utils/resumeDocument";
import { renderResume } from "../../utils/resumePdf";
import Button from "../ui/Button/Button";
import PdfPages from "./PdfPages";
import styles from "./Preview.module.css";
import { useResumePdf } from "./useResumePdf";

const ZOOM_LEVELS = [1, 1.25, 1.5, 2, 3];

interface PreviewContentProps {
  onExpand?: () => void;
  zoomable?: boolean;
}

export default function PreviewContent({
  onExpand,
  zoomable = false,
}: PreviewContentProps) {
  const t = useFormatMessage();
  const { resume, language, blob, failed } = useResumePdf();
  const [pageCount, setPageCount] = useState(0);
  const [errorBlob, setErrorBlob] = useState<Blob | null>(null);
  const [downloadFailed, setDownloadFailed] = useState(false);

  const [zoomIndex, setZoomIndex] = useState(0);
  const viewer = useRef<HTMLDivElement>(null);
  const drawn = useRef<{ zoom: number; scrollWidth: number } | null>(null);

  const isLoading = !blob && !failed;
  const zoom = ZOOM_LEVELS[zoomIndex];
  const canZoomOut = zoomIndex > 0;
  const canZoomIn = zoomIndex < ZOOM_LEVELS.length - 1;

  useLayoutEffect(() => {
    const element = viewer.current;
    if (!element) return;

    const { scrollLeft, scrollTop, clientWidth, scrollWidth } = element;
    const before = drawn.current;
    drawn.current = { zoom, scrollWidth };
    if (!before || before.zoom === zoom) return;

    const centre = (scrollLeft + clientWidth / 2) / before.scrollWidth;
    element.scrollTo({
      left: centre * scrollWidth - clientWidth / 2,
      top: scrollTop * (zoom / before.zoom),
      behavior: "instant",
    });
  }, [zoom]);

  const handleDownload = async () => {
    setDownloadFailed(false);
    try {
      downloadBlob(
        await renderResume(resume, language),
        resumeFileName(resume.personalInfo.name),
      );
    } catch (error) {
      console.error("Error generating PDF:", error);
      setDownloadFailed(true);
    }
  };

  return (
    <>
      <div className={`${styles.toolbar} ${zoomable ? styles.inDialog : ""}`}>
        <Button
          variant="secondary"
          onClick={handleDownload}
          disabled={isLoading}
        >
          <Download size={16} aria-hidden="true" />
          {t(isLoading ? messages.loading : messages.downloadPDF)}
        </Button>
        {onExpand && (
          <Button onClick={onExpand}>
            <Maximize2 size={16} aria-hidden="true" />
            {t(messages.expand)}
          </Button>
        )}
        {zoomable && (
          <div
            className={styles.zoom}
            role="group"
            aria-label={t(messages.zoom)}
          >
            <Button
              variant="borderless"
              onlyIcon
              aria-label={t(messages.zoomOut)}
              aria-disabled={!canZoomOut}
              onClick={() => canZoomOut && setZoomIndex(zoomIndex - 1)}
            >
              <ZoomOut size={18} aria-hidden="true" />
            </Button>
            <span
              className={styles.zoomLevel}
              role="status"
            >{`${zoom * 100}%`}</span>
            <Button
              variant="borderless"
              onlyIcon
              aria-label={t(messages.zoomIn)}
              aria-disabled={!canZoomIn}
              onClick={() => canZoomIn && setZoomIndex(zoomIndex + 1)}
            >
              <ZoomIn size={18} aria-hidden="true" />
            </Button>
          </div>
        )}
        <span className={styles.count} role="status">
          {pageCount > 0 && t(messages.pageCount, { count: pageCount })}
        </span>
      </div>

      {downloadFailed && <p role="alert">{t(messages.downloadError)}</p>}
      {(failed || (blob !== null && errorBlob === blob)) && (
        <p role="alert">{t(messages.previewError)}</p>
      )}

      <div
        ref={viewer}
        className={styles.viewer}
        tabIndex={0}
        role="group"
        aria-label={t(messages.livePreview)}
      >
        {blob && (
          <PdfPages
            blob={blob}
            zoom={zoom}
            onRender={setPageCount}
            onError={() => setErrorBlob(blob)}
          />
        )}
      </div>
    </>
  );
}
