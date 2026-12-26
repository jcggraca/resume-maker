import type { Work, WorkPoint } from "../../utils/types";
import { ArrowDown, ArrowUp, Trash2 } from "lucide-react";
import messages from "../../i18n/messages";
import { useFormatMessage } from "../../i18n/useFormatMessage";
import { useWorkActions, useWorks } from "../../store/workStore";
import { removeKeepingFocus } from "../../utils/focus";
import { entryName } from "../../utils/form";
import OrderButtons from "../OrderButtons/OrderButtons";
import AddButton from "../ui/AddButton/AddButton";
import Button from "../ui/Button/Button";
import CheckBox from "../ui/CheckBox/CheckBox";
import DeleteButton from "../ui/DeleteButton/DeleteButton";
import Input from "../ui/Input/Input";
import TextArea from "../ui/TextArea/TextArea";
import styles from "./WorkExperience.module.css";

export default function WorkExperience() {
  const t = useFormatMessage();
  const works = useWorks();
  const {
    addWork,
    updateWork,
    removeWork,
    addWorkPoint,
    updateWorkPoint,
    removeWorkPoint,
  } = useWorkActions();

  const workName = (work: Work) =>
    entryName(work.company, t(messages.work), work.order);
  const pointName = (work: Work, point: WorkPoint) =>
    `${t(messages.bulletPoint)} ${point.order + 1}, ${workName(work)}`;

  return (
    <section id="work" className="section">
      <h2>{t(messages.workExperience)}</h2>

      {works.map((work) => (
        <div
          className="entry"
          key={work.id}
          role="group"
          aria-label={workName(work)}
        >
          <div className="formGrid">
            <Input
              onChange={(e) =>
                updateWork({ id: work.id, company: e.target.value })
              }
              name={`company-${work.id}`}
              label={t(messages.companyName)}
              placeholder="Google"
              value={work.company}
            />
            <Input
              onChange={(e) =>
                updateWork({ id: work.id, role: e.target.value })
              }
              name={`roleTitle-${work.id}`}
              label={t(messages.roleTitle)}
              placeholder="Team Lead"
              value={work.role}
            />
            <Input
              onChange={(e) =>
                updateWork({ id: work.id, startDate: e.target.value })
              }
              name={`startDate-${work.id}`}
              label={t(messages.startDate)}
              placeholder="Jan 2016"
              value={work.startDate}
            />
            <div>
              <Input
                onChange={(e) =>
                  updateWork({ id: work.id, endDate: e.target.value })
                }
                name={`endDate-${work.id}`}
                label={t(messages.endDate)}
                placeholder={
                  work.currentlyWorking ? t(messages.present) : "Jun 2019"
                }
                value={work.endDate}
                disabled={work.currentlyWorking}
              />
              <CheckBox
                checked={work.currentlyWorking}
                onChange={(e) =>
                  updateWork({
                    id: work.id,
                    currentlyWorking: e.target.checked,
                  })
                }
                label={t(messages.currentlyWorkHere)}
              />
            </div>

            <Input
              onChange={(e) =>
                updateWork({ id: work.id, location: e.target.value })
              }
              name={`location-${work.id}`}
              label={t(messages.location)}
              placeholder="Lisbon, Portugal"
              value={work.location}
            />
          </div>

          <p className={styles.label}>{t(messages.bulletPoints)}</p>

          {work.points.map((point) => (
            <div className={styles.point} key={point.id}>
              <TextArea
                label={pointName(work, point)}
                hideLabel
                name={`work-point-description-${point.id}`}
                value={point.description}
                onChange={(e) =>
                  updateWorkPoint(work.id, {
                    id: point.id,
                    description: e.target.value,
                  })
                }
              />
              <div className={styles.pointActions}>
                <Button
                  variant="borderless"
                  onClick={() =>
                    updateWorkPoint(work.id, {
                      id: point.id,
                      order: point.order - 1,
                    })
                  }
                  disabled={point.order === 0}
                  aria-label={`${t(messages.moveItemUp)}: ${pointName(work, point)}`}
                  onlyIcon
                >
                  <ArrowUp size={16} />
                </Button>
                <Button
                  variant="borderless"
                  onClick={() =>
                    updateWorkPoint(work.id, {
                      id: point.id,
                      order: point.order + 1,
                    })
                  }
                  disabled={point.order === work.points.length - 1}
                  aria-label={`${t(messages.moveItemDown)}: ${pointName(work, point)}`}
                  onlyIcon
                >
                  <ArrowDown size={16} />
                </Button>
                <Button
                  aria-label={`${t(messages.delete)}: ${pointName(work, point)}`}
                  variant="borderless"
                  onClick={() =>
                    removeKeepingFocus(() => removeWorkPoint(work.id, point.id))
                  }
                  onlyIcon
                >
                  <Trash2 size={16} />
                </Button>
              </div>
            </div>
          ))}

          <Button
            onClick={() => addWorkPoint(work.id)}
            aria-label={`${t(messages.add)} ${t(messages.bulletPoint)}: ${workName(work)}`}
          >
            {t(messages.add)} {t(messages.bulletPoint)}
          </Button>

          <div className="entryActions">
            <OrderButtons
              item={work}
              label={workName(work)}
              list={works}
              onClick={updateWork}
            />

            <DeleteButton
              textId="work"
              label={workName(work)}
              onClick={() => removeKeepingFocus(() => removeWork(work.id))}
            />
          </div>
        </div>
      ))}

      <AddButton textId="work" onClick={addWork} />
    </section>
  );
}
