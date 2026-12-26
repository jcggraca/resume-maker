import messages from "../../i18n/messages";
import { useFormatMessage } from "../../i18n/useFormatMessage";
import { useSkillActions, useSkills } from "../../store/skillStore";
import { removeKeepingFocus } from "../../utils/focus";
import { entryName } from "../../utils/form";
import OrderButtons from "../OrderButtons/OrderButtons";
import AddButton from "../ui/AddButton/AddButton";
import DeleteButton from "../ui/DeleteButton/DeleteButton";
import Input from "../ui/Input/Input";
import TextArea from "../ui/TextArea/TextArea";

export default function Skills() {
  const t = useFormatMessage();
  const skills = useSkills();
  const { addSkill, updateSkill, removeSkill } = useSkillActions();

  return (
    <section id="skills" className="section">
      <h2>{t(messages.skills)}</h2>

      {skills.map((skill) => (
        <div
          className="entry"
          key={skill.id}
          role="group"
          aria-label={entryName(skill.name, t(messages.skill), skill.order)}
        >
          <Input
            label={t(messages.category)}
            name={`skill-category-${skill.id}`}
            placeholder="Front End"
            value={skill.name}
            onChange={(e) =>
              updateSkill({ id: skill.id, name: e.target.value })
            }
          />
          <TextArea
            label={t(messages.description)}
            name={`skill-description-${skill.id}`}
            placeholder="JavaScript, TypeScript, React, Teamwork…"
            value={skill.description}
            onChange={(e) =>
              updateSkill({ id: skill.id, description: e.target.value })
            }
          />

          <div className="entryActions">
            <OrderButtons
              item={skill}
              label={entryName(skill.name, t(messages.skill), skill.order)}
              list={skills}
              onClick={updateSkill}
            />

            <DeleteButton
              textId="skill"
              label={entryName(skill.name, t(messages.skill), skill.order)}
              onClick={() => removeKeepingFocus(() => removeSkill(skill.id))}
            />
          </div>
        </div>
      ))}

      <AddButton textId="skill" onClick={addSkill} />
    </section>
  );
}
