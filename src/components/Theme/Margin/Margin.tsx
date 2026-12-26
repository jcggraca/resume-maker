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

const INK = "#141414";
const INK_SOFT = "#555555";

const MARGIN = 126;

const MAX_HALF_LINE = 34;

const keepWhole = (word: string) =>
  word.length > 40 ? (word.match(/.{1,10}/gu) ?? [word]) : [word];

const styles = StyleSheet.create({
  page: {
    paddingVertical: 44,
    paddingHorizontal: 42,
    fontSize: 10,
    lineHeight: 1.4,
    color: INK,
  },
  header: {
    marginLeft: MARGIN,
    marginBottom: 24,
  },
  name: {
    fontSize: 28,
    fontWeight: "bold",
    letterSpacing: -0.6,
    lineHeight: 1.1,
  },
  jobTitle: {
    fontSize: 13,
    marginTop: 4,
  },
  contacts: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 12,
    fontSize: 9,
  },
  contact: {
    width: "50%",
    paddingRight: 12,
    marginBottom: 2,
  },
  link: {
    color: INK,
    textDecoration: "none",
  },
  wide: {
    width: "100%",
  },
  projectLink: {
    color: INK_SOFT,
    textDecoration: "none",
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    textTransform: "upperfirst",
    fontWeight: "bold",
    paddingRight: 14,
  },
  row: {
    flexDirection: "row",
  },
  grow: {
    flex: 1,
  },
  strong: {
    fontWeight: "bold",
  },
  aside: {
    maxWidth: "45%",
    marginLeft: 12,
    color: INK_SOFT,
    textAlign: "right",
  },
  term: {
    width: 100,
    paddingRight: 10,
    fontWeight: "bold",
  },
  point: {
    flexDirection: "row",
    marginTop: 3,
  },
  bullet: {
    width: 10,
    color: INK_SOFT,
  },
});

const isLong = (link: string) => cleanUrl(link).length > MAX_HALF_LINE;

const projectLink = (link: string) =>
  link.trim() && (
    <Link href={ensureProtocol(link)} style={styles.projectLink}>
      {cleanUrl(link)}
    </Link>
  );

function Headline({
  children,
  aside,
}: {
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <View style={styles.row}>
      <Text style={styles.grow} hyphenationCallback={keepWhole}>
        {children}
      </Text>
      {aside ? (
        <Text style={styles.aside} hyphenationCallback={keepWhole}>
          {aside}
        </Text>
      ) : null}
    </View>
  );
}

function Term({ name, children }: { name: string; children: string }) {
  return (
    <View style={styles.row}>
      {name.trim() ? (
        <Text style={styles.term} hyphenationCallback={keepWhole}>
          {name}
        </Text>
      ) : null}
      <Text style={styles.grow} hyphenationCallback={keepWhole}>
        {children}
      </Text>
    </View>
  );
}

const Margin: FC<TemplatesProps> = ({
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
    {
      key: "email",
      label: personalInfo.email,
      href: `mailto:${personalInfo.email}`,
    },
    { key: "phone", label: personalInfo.phone, href: "" },
    {
      key: "website",
      label: cleanUrl(personalInfo.website),
      href: ensureProtocol(personalInfo.website),
    },
    { key: "location", label: personalInfo.location, href: "" },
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

  const section = (
    id: string,
    title: string,
    entries: { key: string; text: string[]; node: ReactNode }[],
    gap = 0,
  ) => (
    <Entries
      key={id}
      style={styles.section}
      titleWidth={MARGIN}
      title={
        <Text style={styles.sectionTitle} hyphenationCallback={keepWhole}>
          {title}
        </Text>
      }
      entries={entries.map((entry, index) => ({
        ...entry,
        node: (
          <View style={{ marginBottom: index < entries.length - 1 ? gap : 0 }}>
            {entry.node}
          </View>
        ),
      }))}
    />
  );

  const content: Record<SectionId, ReactNode> = {
    works: section(
      "works",
      translations.experience,
      works.map((work) => ({
        key: work.id,
        text: [
          work.company,
          work.role,
          ...work.points.map((point) => point.description),
        ],
        node: (
          <View>
            <Headline
              aside={joinFilled(
                [
                  work.startDate,
                  work.currentlyWorking ? translations.present : work.endDate,
                ],
                " – ",
              )}
            >
              <Text style={styles.strong}>{work.company}</Text>
            </Headline>
            {(work.role || work.location) && (
              <Headline aside={work.location}>{work.role}</Headline>
            )}
            {work.points
              .filter((point) => point.description.trim())
              .map((point) => (
                <View key={point.id} style={styles.point}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.grow} hyphenationCallback={keepWhole}>
                    {point.description}
                  </Text>
                </View>
              ))}
          </View>
        ),
      })),
      10,
    ),
    skills: section(
      "skills",
      translations.skills,
      skills.map((skill) => ({
        key: skill.id,
        text: [skill.name, skill.description],
        node: <Term name={skill.name}>{skill.description}</Term>,
      })),
      3,
    ),
    languages: section(
      "languages",
      translations.languages,
      languages.map((item) => ({
        key: item.id,
        text: [item.name],
        node: <Term name={item.name}>{item.level}</Term>,
      })),
      3,
    ),
    education: section(
      "education",
      translations.education,
      education.map((item) => ({
        key: item.id,
        text: [item.institution, item.degree],
        node: (
          <View>
            <Headline aside={item.date}>
              <Text style={styles.strong}>{item.institution}</Text>
            </Headline>
            {item.degree && (
              <Text hyphenationCallback={keepWhole}>{item.degree}</Text>
            )}
          </View>
        ),
      })),
      8,
    ),
    certifications: section(
      "certifications",
      translations.certifications,
      certifications.map((item) => ({
        key: item.id,
        text: [item.name, item.description],
        node: (
          <View>
            <Headline aside={item.date}>
              <Text style={styles.strong}>{item.name}</Text>
            </Headline>
            {item.description && (
              <Text hyphenationCallback={keepWhole}>{item.description}</Text>
            )}
          </View>
        ),
      })),
      8,
    ),
    projects: section(
      "projects",
      translations.projects,
      projects.map((project) => ({
        key: project.id,
        text: [project.name, project.description],
        node: (
          <View>
            <Headline
              aside={!isLong(project.link) && projectLink(project.link)}
            >
              <Text style={styles.strong}>{project.name}</Text>
            </Headline>
            {isLong(project.link) && (
              <Text hyphenationCallback={keepWhole}>
                {projectLink(project.link)}
              </Text>
            )}
            {project.description && (
              <Text hyphenationCallback={keepWhole}>{project.description}</Text>
            )}
          </View>
        ),
      })),
      8,
    ),
    hobbies:
      hobbies.trim() &&
      section("hobbies", translations.hobbies, [
        {
          key: "hobbies",
          text: [hobbies],
          node: <Text hyphenationCallback={keepWhole}>{hobbies}</Text>,
        },
      ]),
  };

  return (
    <Document
      title={personalInfo.name}
      author={personalInfo.name}
      language={language}
    >
      <Page size="A4" style={[styles.page, { fontFamily: font }]}>
        <View style={styles.header}>
          <Text style={styles.name} hyphenationCallback={keepWhole}>
            {personalInfo.name}
          </Text>
          {personalInfo.jobTitle && (
            <Text style={styles.jobTitle} hyphenationCallback={keepWhole}>
              {personalInfo.jobTitle}
            </Text>
          )}
          <View style={styles.contacts}>
            {contacts.map((contact) => (
              <Text
                key={contact.key}
                style={
                  isLong(contact.label)
                    ? [styles.contact, styles.wide]
                    : styles.contact
                }
                hyphenationCallback={keepWhole}
              >
                {contact.href ? (
                  <Link href={contact.href} style={styles.link}>
                    {contact.label}
                  </Link>
                ) : (
                  contact.label
                )}
              </Text>
            ))}
          </View>
        </View>

        {personalInfo.summary.trim() &&
          section("summary", translations.summary, [
            {
              key: "summary",
              text: [personalInfo.summary],
              node: (
                <Text hyphenationCallback={keepWhole}>
                  {personalInfo.summary}
                </Text>
              ),
            },
          ])}

        {sections.map((id) => content[id])}
      </Page>
    </Document>
  );
};

export default Margin;
