import type { Locale } from "../../utils/types";
import messages from "../../i18n/messages";
import { useFormatMessage } from "../../i18n/useFormatMessage";
import {
  useCustomizationActions,
  useResumeLanguage,
} from "../../store/customizationStore";
import Select from "../ui/Select/Select";

export default function ResumeLanguage() {
  const t = useFormatMessage();
  const language = useResumeLanguage();
  const { setLanguage } = useCustomizationActions();

  return (
    <Select
      name="resume-language"
      label={t(messages.resumeLanguage)}
      value={language ?? ""}
      onChange={(e) => setLanguage((e.target.value || null) as Locale | null)}
    >
      <option value="">{t(messages.sameAsApp)}</option>
      <option value="en">{t(messages.english)}</option>
      <option value="pt">{t(messages.portuguese)}</option>
    </Select>
  );
}
