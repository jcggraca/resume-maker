import messages from "../../i18n/messages";
import { useFormatMessage } from "../../i18n/useFormatMessage";
import { useProjectActions, useProjects } from "../../store/projectStore";
import { removeKeepingFocus } from "../../utils/focus";
import { entryName } from "../../utils/form";
import OrderButtons from "../OrderButtons/OrderButtons";
import AddButton from "../ui/AddButton/AddButton";
import DeleteButton from "../ui/DeleteButton/DeleteButton";
import TextArea from "../ui/TextArea/TextArea";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const t = useFormatMessage();

  const projects = useProjects();
  const { addProject, updateProject, removeProject } = useProjectActions();

  return (
    <section id="projects" className="section">
      <h2>{t(messages.projects)}</h2>

      {projects.map((project) => (
        <div
          className="entry"
          key={project.id}
          role="group"
          aria-label={entryName(
            project.name,
            t(messages.project),
            project.order,
          )}
        >
          <ProjectCard project={project} />

          <TextArea
            label={t(messages.description)}
            name={`project-description-${project.id}`}
            placeholder={t(messages.description)}
            value={project.description}
            onChange={(e) =>
              updateProject({ id: project.id, description: e.target.value })
            }
            rows={5}
          />

          <div className="entryActions">
            <OrderButtons
              item={project}
              label={entryName(
                project.name,
                t(messages.project),
                project.order,
              )}
              list={projects}
              onClick={updateProject}
            />

            <DeleteButton
              textId="project"
              label={entryName(
                project.name,
                t(messages.project),
                project.order,
              )}
              onClick={() =>
                removeKeepingFocus(() => removeProject(project.id))
              }
            />
          </div>
        </div>
      ))}

      <AddButton textId="project" onClick={addProject} />
    </section>
  );
}
