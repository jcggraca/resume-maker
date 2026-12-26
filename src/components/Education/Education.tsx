import messages from "../../i18n/messages";
import { useFormatMessage } from "../../i18n/useFormatMessage";
import { useEducation, useEducationActions } from "../../store/educationStore";
import { removeKeepingFocus } from "../../utils/focus";
import { entryName } from "../../utils/form";
import OrderButtons from "../OrderButtons/OrderButtons";
import AddButton from "../ui/AddButton/AddButton";
import DeleteButton from "../ui/DeleteButton/DeleteButton";
import EducationItem from "./EducationItem";

export default function Education() {
  const t = useFormatMessage();
  const education = useEducation();
  const { addEducation, updateEducation, removeEducation } =
    useEducationActions();

  return (
    <section id="education" className="section">
      <h2>{t(messages.education)}</h2>

      {education.map((item) => (
        <div
          className="entry"
          key={item.id}
          role="group"
          aria-label={entryName(
            item.institution,
            t(messages.education),
            item.order,
          )}
        >
          <EducationItem id={item.id} />
          <div className="entryActions">
            <OrderButtons
              item={item}
              label={entryName(
                item.institution,
                t(messages.education),
                item.order,
              )}
              list={education}
              onClick={updateEducation}
            />
            <DeleteButton
              textId="education"
              label={entryName(
                item.institution,
                t(messages.education),
                item.order,
              )}
              onClick={() => removeKeepingFocus(() => removeEducation(item.id))}
            />
          </div>
        </div>
      ))}

      <AddButton textId="education" onClick={addEducation} />
    </section>
  );
}
