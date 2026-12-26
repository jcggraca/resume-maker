import type { ChangeEvent } from "react";
import { useRef, useState } from "react";
import messages from "../../i18n/messages";
import { useFormatMessage } from "../../i18n/useFormatMessage";
import {
  addResumes,
  createResume,
  deleteResume,
  duplicateResume,
  getAllResumes,
  openResume,
  renameResume,
  useResumeStore,
} from "../../store/resumeStore";
import { downloadBlob } from "../../utils/download";
import { removeKeepingFocus } from "../../utils/focus";
import { parseBackup, serializeBackup } from "../../utils/resumeDocument";
import Button from "../ui/Button/Button";
import Input from "../ui/Input/Input";
import Select from "../ui/Select/Select";
import styles from "./Resumes.module.css";

type Notice = "importDone" | "importError" | "storageError";

export default function Resumes() {
  const t = useFormatMessage();
  const resumes = useResumeStore((state) => state.resumes);
  const activeId = useResumeStore((state) => state.activeId);
  const fileInput = useRef<HTMLInputElement>(null);
  const [notice, setNotice] = useState<Notice | null>(null);

  const activeName =
    resumes.find((resume) => resume.id === activeId)?.name ?? "";

  const run = (action: () => void) => {
    setNotice(null);
    try {
      action();
    } catch (error) {
      console.error("Error saving resumes:", error);
      setNotice("storageError");
    }
  };

  const handleExport = () => {
    const date = new Date().toISOString().slice(0, 10);
    const backup = new Blob([serializeBackup(getAllResumes())], {
      type: "application/json",
    });
    downloadBlob(backup, `resume-maker-${date}.json`);
  };

  const handleImport = async (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target;
    const file = input.files?.[0];
    if (!file) return;

    input.value = "";

    try {
      const imported = parseBackup(await file.text());
      run(() => {
        addResumes(imported);
        setNotice("importDone");
      });
    } catch {
      setNotice("importError");
    }
  };

  return (
    <section id="resumes" className={styles.root}>
      <h2>{t(messages.myResumes)}</h2>

      <div className={styles.bar}>
        <Select
          name="open-resume"
          label={t(messages.openResume)}
          value={activeId}
          onChange={(e) => run(() => openResume(e.target.value))}
        >
          {resumes.map((resume) => (
            <option key={resume.id} value={resume.id}>
              {resume.name || t(messages.untitledResume)}
            </option>
          ))}
        </Select>
        <div className={styles.actions}>
          <Button onClick={() => run(() => createResume(""))}>
            {t(messages.newResume)}
          </Button>
          <Button
            onClick={() =>
              run(() =>
                duplicateResume(
                  `${activeName || t(messages.untitledResume)} (${t(messages.copyOf)})`,
                ),
              )
            }
          >
            {t(messages.duplicate)}
          </Button>
        </div>
      </div>

      <details>
        <summary className={styles.summary}>
          {t(messages.manageResumes)}
        </summary>
        <div className={styles.panel}>
          <Input
            name="resume-name"
            label={t(messages.resumeName)}
            placeholder={t(messages.untitledResume)}
            value={activeName}
            onChange={(e) => renameResume(e.target.value)}
          />
          <p>{t(messages.backupHint)}</p>
          <div className={styles.actions}>
            <Button onClick={handleExport}>{t(messages.exportBackup)}</Button>
            <Button onClick={() => fileInput.current?.click()}>
              {t(messages.importBackup)}
            </Button>
            <input
              ref={fileInput}
              type="file"
              accept=".json,application/json"
              aria-label={t(messages.importBackup)}
              onChange={handleImport}
              hidden
            />
            <Button
              variant="borderless"
              disabled={resumes.length === 1}
              onClick={() => run(() => removeKeepingFocus(deleteResume))}
            >
              {t(messages.deleteResume)}
            </Button>
          </div>
        </div>
      </details>

      <p className={styles.notice} role="status">
        {notice && t(messages[notice])}
      </p>
      <p className={styles.privacy}>{t(messages.privacy)}</p>
    </section>
  );
}
