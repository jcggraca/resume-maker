import type { PDFDocumentProxy } from "pdfjs-dist";
import {
  getDocument,
  GlobalWorkerOptions,
} from "pdfjs-dist/legacy/build/pdf.mjs";
import workerUrl from "pdfjs-dist/legacy/build/pdf.worker.min.mjs?url";
import { useEffect, useRef } from "react";
import messages from "../../i18n/messages";
import { useFormatMessage } from "../../i18n/useFormatMessage";
import styles from "./Preview.module.css";

GlobalWorkerOptions.workerSrc = workerUrl;

interface PdfPagesProps {
  blob: Blob;
  zoom?: number;
  onRender: (pageCount: number) => void;
  onError: () => void;
}

const MAX_PIXELS = 16_000_000;

async function drawPage(pdf: PDFDocumentProxy, number: number, width: number) {
  const page = await pdf.getPage(number);
  const size = page.getViewport({ scale: 1 });
  const scale = Math.min(
    (width * window.devicePixelRatio) / size.width,
    Math.sqrt(MAX_PIXELS / (size.width * size.height)),
  );
  const viewport = page.getViewport({ scale });
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(viewport.width);
  canvas.height = Math.round(viewport.height);
  await page.render({ canvas, viewport }).promise;
  return canvas;
}

async function drawPages(task: ReturnType<typeof getDocument>, width: number) {
  const pdf = await task.promise;
  return Promise.all(
    Array.from({ length: pdf.numPages }, (_, index) =>
      drawPage(pdf, index + 1, width),
    ),
  );
}

export default function PdfPages({
  blob,
  zoom = 1,
  onRender,
  onError,
}: PdfPagesProps) {
  const t = useFormatMessage();
  const container = useRef<HTMLDivElement>(null);
  const latest = useRef({ t, onRender, onError });

  useEffect(() => {
    latest.current = { t, onRender, onError };
  });

  useEffect(() => {
    let stale = false;
    let task: ReturnType<typeof getDocument> | undefined;

    const draw = async () => {
      try {
        const data = await blob.arrayBuffer();
        if (stale) return;

        task = getDocument({ data });
        const canvases = await drawPages(
          task,
          container.current?.clientWidth || 600,
        );
        if (stale) return;

        canvases.forEach((canvas, index) => {
          canvas.setAttribute("role", "img");
          canvas.setAttribute(
            "aria-label",
            latest.current.t(messages.pageLabel, {
              page: index + 1,
              count: canvases.length,
            }),
          );
        });
        container.current?.replaceChildren(...canvases);
        latest.current.onRender(canvases.length);
      } catch (error) {
        if (stale) return;
        console.error("Error drawing the preview:", error);
        latest.current.onError();
      }
    };

    void draw();

    return () => {
      stale = true;
      void task?.destroy();
    };
  }, [blob, zoom]);

  return (
    <div
      ref={container}
      className={styles.pages}
      style={{ width: `calc(min(100%, 50rem) * ${zoom})` }}
    />
  );
}
