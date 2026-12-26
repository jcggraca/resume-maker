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

const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontSize: 10,
  },
  header: {
    marginBottom: 5,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 5,
  },
  jobTitle: {
    fontSize: 12,
    marginBottom: 5,
  },
  contactInfo: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "#000",
    paddingBottom: 5,
    marginBottom: 5,
  },
  link: {
    color: "#0000EE",
    marginRight: 5,
  },
  sectionTitle: {
    textTransform: "capitalize",
    fontSize: 12,
    fontWeight: "bold",
    borderBottomWidth: 1,
    borderBottomColor: "#000",
    marginTop: 10,
    marginBottom: 5,
  },
  grow: {
    flex: 1,
    marginRight: 10,
  },
  skillCategory: {
    fontWeight: "bold",
  },
  languageCategory: {
    fontWeight: "bold",
    marginRight: 2,
  },
  skillsRow: {
    marginBottom: 5,
  },
  languageRow: {
    flexDirection: "row",
  },
  experienceItem: {
    marginBottom: 5,
  },
  experienceHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 5,
  },
  role: {
    fontWeight: "bold",
  },
  dateRange: {
    fontStyle: "italic",
  },
  bulletPoint: {
    flexDirection: "row",
    marginBottom: 3,
  },
  bullet: {
    width: 10,
    textAlign: "center",
  },
  bulletText: {
    flex: 1,
  },
  certifications: {
    marginTop: 5,
  },
  certificationItem: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  skills: {
    fontSize: 10,
    maxWidth: 470,
  },
});

const Minimal: FC<TemplatesProps> = ({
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
  const contacts = [
    { key: "location", label: personalInfo.location, href: "" },
    { key: "phone", label: personalInfo.phone, href: "" },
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
  ].filter((contact) => contact.label.trim());

  const content: Record<SectionId, ReactNode> = {
    works: (
      <Entries
        key="works"
        title={
          <Text style={styles.sectionTitle}>{translations.experience}</Text>
        }
        entries={works.map((work) => ({
          key: work.id,
          text: [
            work.company,
            work.role,
            ...work.points.map((point) => point.description),
          ],
          node: (
            <View style={styles.experienceItem}>
              <View style={styles.experienceHeader}>
                <Text style={[styles.role, styles.grow]}>
                  {joinFilled([work.company, work.role, work.location], ", ")}
                </Text>
                <Text style={styles.dateRange}>
                  {joinFilled(
                    [
                      work.startDate,
                      work.currentlyWorking
                        ? translations.present
                        : work.endDate,
                    ],
                    " – ",
                  )}
                </Text>
              </View>
              {work.points
                .filter((point) => point.description.trim())
                .map((point) => (
                  <View key={point.id} style={styles.bulletPoint}>
                    <Text style={styles.bullet}>•</Text>
                    <Text style={styles.bulletText}>{point.description}</Text>
                  </View>
                ))}
            </View>
          ),
        }))}
      />
    ),
    skills: (
      <Entries
        key="skills"
        title={<Text style={styles.sectionTitle}>{translations.skills}</Text>}
        entries={skills.map((skill) => ({
          key: skill.id,
          text: [skill.name + skill.description],
          node: (
            <Text style={styles.skillsRow}>
              {skill.name && (
                <Text style={styles.skillCategory}>{`${skill.name}: `}</Text>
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
        style={styles.certifications}
        title={
          <Text style={styles.sectionTitle}>{translations.languages}</Text>
        }
        entries={languages.map((language) => ({
          key: language.id,
          text: [language.name],
          node: (
            <View style={styles.languageRow}>
              <Text style={styles.languageCategory}>{language.name}</Text>
              <Text style={styles.skills}>
                {language.level && `- ${language.level}`}
              </Text>
            </View>
          ),
        }))}
      />
    ),
    education: (
      <Entries
        key="education"
        style={styles.certifications}
        title={
          <Text style={styles.sectionTitle}>{translations.education}</Text>
        }
        entries={education.map((item) => ({
          key: item.id,
          text: [item.institution, item.degree],
          node: (
            <View>
              <View style={styles.certificationItem}>
                <Text style={styles.grow}>{item.institution}</Text>
                <Text style={styles.dateRange}>{item.date}</Text>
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
        style={styles.certifications}
        title={
          <Text style={styles.sectionTitle}>{translations.certifications}</Text>
        }
        entries={certifications.map((certification) => ({
          key: certification.id,
          text: [certification.name + certification.description],
          node: (
            <View style={styles.certificationItem}>
              <Text style={styles.grow}>
                {certification.name}
                {certification.description && `, ${certification.description}`}
              </Text>
              <Text style={styles.dateRange}>{certification.date}</Text>
            </View>
          ),
        }))}
      />
    ),
    projects: (
      <Entries
        key="projects"
        style={styles.certifications}
        title={<Text style={styles.sectionTitle}>{translations.projects}</Text>}
        entries={projects.map((project) => ({
          key: project.id,
          text: [project.name, project.description],
          node: (
            <View>
              <View style={styles.certificationItem}>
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
        style={styles.certifications}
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
          <Text style={styles.jobTitle}>{personalInfo.jobTitle}</Text>
          <Text style={styles.contactInfo}>
            {contacts.map((contact, index) => (
              <Text key={contact.key}>
                {index > 0 && " | "}
                {contact.href ? (
                  <Link href={contact.href} style={styles.link}>
                    {contact.label}
                  </Link>
                ) : (
                  contact.label
                )}
              </Text>
            ))}
          </Text>

          <Text>{personalInfo.summary}</Text>
        </View>

        {sections.map((section) => content[section])}
      </Page>
    </Document>
  );
};

export default Minimal;
