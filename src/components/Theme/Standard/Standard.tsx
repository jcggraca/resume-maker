import type { FC, ReactNode } from "react";
import type { SectionId, TemplatesProps } from "../../../utils/types";
import {
  Document,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import { cleanUrl, ensureProtocol, joinFilled } from "../../../utils/form";
import Entries from "../Entries";
import Item from "./Item";

const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontSize: 11,
  },
  header: {
    marginBottom: 10,
    textAlign: "center",
  },
  name: {
    fontSize: 24,
    fontWeight: "bold",
  },
  title: {
    fontSize: 14,
    marginBottom: 10,
  },
  contact: {
    fontSize: 10,
    marginBottom: 5,
  },
  section: {
    marginBottom: 10,
  },
  sectionTitle: {
    textTransform: "uppercase",
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: "#000",
    paddingBottom: 5,
  },
  item: {
    marginBottom: 5,
  },
  grow: {
    flex: 1,
    marginRight: 10,
  },
  itemSkill: {
    fontSize: 10,
    marginBottom: 5,
  },
  skillName: {
    fontSize: 11,
    fontWeight: "bold",
  },
  itemTitle: {
    fontWeight: "bold",
    fontSize: 12,
  },
  itemHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  date: {
    fontSize: 10,
  },
  location: {
    fontSize: 10,
  },
});

interface Contact {
  key: string;
  label: string;
  href?: string;
}

function Contacts({ items }: { items: Contact[] }) {
  return (
    <Text style={styles.contact}>
      {items
        .filter((item) => item.label.trim())
        .map((item, index) => (
          <Text key={item.key}>
            {index > 0 && " | "}
            {item.href ? (
              <Link href={item.href}>{item.label}</Link>
            ) : (
              item.label
            )}
          </Text>
        ))}
    </Text>
  );
}

const Standard: FC<TemplatesProps> = ({
  font,
  language,
  sections,
  personalInfo,
  certifications,
  works,
  skills,
  languages,
  education,
  translations,
  hobbies,
  projects,
}) => {
  const links = [
    {
      key: "email",
      label: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    {
      key: "website",
      label: cleanUrl(personalInfo.website),
      href: ensureProtocol(personalInfo.website),
    },
    {
      key: "github",
      label: cleanUrl(personalInfo.github),
      href: ensureProtocol(personalInfo.github),
    },
    {
      key: "linkedin",
      label: cleanUrl(personalInfo.linkedin),
      href: ensureProtocol(personalInfo.linkedin),
    },
  ];
  const details = [
    { key: "phone", label: personalInfo.phone },
    { key: "location", label: personalInfo.location },
  ];

  const content: Record<SectionId, ReactNode> = {
    works: (
      <Entries
        key="works"
        style={styles.section}
        title={
          <Text style={styles.sectionTitle}>{translations.experience}</Text>
        }
        entries={works.map((experience) => ({
          key: experience.id,
          text: [
            experience.company,
            experience.role,
            ...experience.points.map((point) => point.description),
          ],
          node: (
            <View style={styles.item}>
              <View style={styles.itemHeader}>
                <Text style={[styles.itemTitle, styles.grow]}>
                  {experience.company}
                </Text>
                <Text style={styles.date}>
                  {joinFilled(
                    [
                      experience.startDate,
                      experience.currentlyWorking
                        ? translations.present
                        : experience.endDate,
                    ],
                    " - ",
                  )}
                </Text>
              </View>
              <View style={styles.itemHeader}>
                <Text style={[styles.grow, { marginBottom: 5 }]}>
                  {experience.role}
                </Text>
                <Text style={styles.location}>{experience.location}</Text>
              </View>

              {experience.points
                .filter((point) => point.description.trim())
                .map((point) => (
                  <Item key={point.id}>{point.description}</Item>
                ))}
            </View>
          ),
        }))}
      />
    ),
    skills: (
      <Entries
        key="skills"
        style={styles.section}
        title={<Text style={styles.sectionTitle}>{translations.skills}</Text>}
        entries={skills.map((skill) => ({
          key: skill.id,
          text: [skill.name + skill.description],
          node: (
            <Text style={styles.itemSkill}>
              {skill.name && (
                <Text style={styles.skillName}>{`${skill.name}: `}</Text>
              )}
              {skill.description}
            </Text>
          ),
        }))}
      />
    ),
    languages: (
      <Entries
        key="languages"
        style={styles.section}
        title={
          <Text style={styles.sectionTitle}>{translations.languages}</Text>
        }
        entries={languages.map((language) => ({
          key: language.id,
          text: [language.name],
          node: (
            <View>
              <Text>{joinFilled([language.name, language.level], " - ")}</Text>
            </View>
          ),
        }))}
      />
    ),
    education: (
      <Entries
        key="education"
        style={styles.section}
        title={
          <Text style={styles.sectionTitle}>{translations.education}</Text>
        }
        entries={education.map((item) => ({
          key: item.id,
          text: [item.institution, item.degree],
          node: (
            <View style={styles.item}>
              <View style={styles.itemHeader}>
                <Text style={[styles.itemTitle, styles.grow]}>
                  {item.institution}
                </Text>
                <Text style={styles.date}>{item.date}</Text>
              </View>

              <Text>{item.degree}</Text>
            </View>
          ),
        }))}
      />
    ),
    certifications: (
      <Entries
        key="certifications"
        style={styles.section}
        title={
          <Text style={styles.sectionTitle}>{translations.certifications}</Text>
        }
        entries={certifications.map((item) => ({
          key: item.id,
          text: [item.name + item.description],
          node: (
            <View style={styles.itemHeader}>
              <Text style={styles.grow}>
                <Text style={{ fontWeight: "bold" }}>{item.name}</Text>
                {item.description && `, ${item.description}`}
              </Text>
              <Text style={styles.date}>{item.date}</Text>
            </View>
          ),
        }))}
      />
    ),
    projects: (
      <Entries
        key="projects"
        style={styles.section}
        title={<Text style={styles.sectionTitle}>{translations.projects}</Text>}
        entries={projects.map((project) => ({
          key: project.id,
          text: [project.name, project.description],
          node: (
            <View>
              <View style={styles.itemHeader}>
                <Text style={styles.grow}>{project.name}</Text>
                {project.link && (
                  <Link href={ensureProtocol(project.link)}>
                    {cleanUrl(project.link)}
                  </Link>
                )}
              </View>
              {project.description && <Text>{project.description}</Text>}
            </View>
          ),
        }))}
      />
    ),
    hobbies: hobbies.trim() && (
      <Entries
        key="hobbies"
        style={styles.section}
        title={<Text style={styles.sectionTitle}>{translations.hobbies}</Text>}
        entries={[
          { key: "hobbies", text: [hobbies], node: <Text>{hobbies}</Text> },
        ]}
      />
    ),
  };

  return (
    <Document
      title={personalInfo.name}
      author={personalInfo.name}
      language={language}
    >
      <Page size="A4" style={[styles.page, { fontFamily: font }]}>
        <View style={styles.header}>
          <Text style={styles.name}>{personalInfo.name}</Text>
          <Text style={styles.title}>{personalInfo.jobTitle}</Text>
          <Contacts items={links} />
          <Contacts items={details} />
        </View>

        {personalInfo.summary && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{translations.summary}</Text>
            <Text>{personalInfo.summary}</Text>
          </View>
        )}

        {sections.map((section) => content[section])}
      </Page>
    </Document>
  );
};

export default Standard;
