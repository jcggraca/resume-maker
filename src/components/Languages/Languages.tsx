import messages from "../../i18n/messages";
import { useFormatMessage } from "../../i18n/useFormatMessage";
import { useLanguageActions, useLanguages } from "../../store/languageStore";
import { removeKeepingFocus } from "../../utils/focus";
import { entryName } from "../../utils/form";
import OrderButtons from "../OrderButtons/OrderButtons";
import AddButton from "../ui/AddButton/AddButton";
import DeleteButton from "../ui/DeleteButton/DeleteButton";
import Input from "../ui/Input/Input";

export default function Languages() {
  const t = useFormatMessage();

  const languages = useLanguages();
  const { addLanguage, updateLanguage, removeLanguage } = useLanguageActions();

  return (
    <section id="languages" className="section">
      <h2>{t(messages.languages)}</h2>

      {languages.map((language) => (
        <div
          className="entry"
          key={language.id}
          role="group"
          aria-label={entryName(
            language.name,
            t(messages.language),
            language.order,
          )}
        >
          <div className="formGrid">
            <Input
              label={t(messages.name)}
              name={`language-name-${language.id}`}
              placeholder={t(messages.portuguese)}
              value={language.name}
              onChange={(e) =>
                updateLanguage({ id: language.id, name: e.target.value })
              }
            />
            <Input
              label={t(messages.level)}
              name={`language-description-${language.id}`}
              placeholder="B1"
              value={language.level}
              onChange={(e) =>
                updateLanguage({ id: language.id, level: e.target.value })
              }
            />
          </div>

          <div className="entryActions">
            <OrderButtons
              item={language}
              label={entryName(
                language.name,
                t(messages.language),
                language.order,
              )}
              list={languages}
              onClick={updateLanguage}
            />

            <DeleteButton
              textId="language"
              label={entryName(
                language.name,
                t(messages.language),
                language.order,
              )}
              onClick={() =>
                removeKeepingFocus(() => removeLanguage(language.id))
              }
            />
          </div>
        </div>
      ))}

      <AddButton textId="language" onClick={addLanguage} />
    </section>
  );
}
