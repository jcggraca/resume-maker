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
import {
  cleanUrl,
  ensureProtocol,
  joinFilled,
  keepWhole,
} from "../../../utils/form";
import Entries from "../Entries";

const GREEN = "#1e4d3b";
const INK = "#1a1a1a";
const INK_SOFT = "#555555";
const PADDING_X = 42;
const PADDING_Y = 40;

const styles = StyleSheet.create({
  page: {
    paddingVertical: PADDING_Y,
    paddingHorizontal: PADDING_X,
    fontSize: 10,
    lineHeight: 1.4,
    color: INK,
  },
  banner: {
    marginTop: -PADDING_Y,
    marginHorizontal: -PADDING_X,
    marginBottom: 20,
    paddingTop: 32,
    paddingBottom: 24,
    paddingHorizontal: PADDING_X,
    backgroundColor: GREEN,
    color: "#ffffff",
  },
  name: {
    fontSize: 26,
    fontWeight: "bold",
    letterSpacing: -0.5,
    lineHeight: 1.1,
  },
  jobTitle: {
    fontSize: 13,
    marginTop: 4,
  },
  contacts: {
    flexDirection: "row",
    flexWrap: "wrap",
    columnGap: 18,
    rowGap: 2,
    marginTop: 14,
    fontSize: 9,
  },
  contactLink: {
    color: "#ffffff",
    textDecoration: "none",
  },
  summary: {
    fontSize: 11,
    marginBottom: 18,
  },
  section: {
    marginBottom: 18,
  },
  sectionTitle: {
    textTransform: "upperfirst",
    fontSize: 13,
    fontWeight: "bold",
    color: GREEN,
    marginBottom: 9,
  },
  row: {
    flexDirection: "row",
  },
  side: {
    width: 116,
    paddingRight: 14,
  },
  main: {
    flex: 1,
  },
  soft: {
    color: INK_SOFT,
  },
  strong: {
    fontWeight: "bold",
  },
  link: {
    color: GREEN,
    textDecoration: "none",
  },
  point: {
    flexDirection: "row",
    marginTop: 3,
  },
  bullet: {
    width: 10,
    color: GREEN,
  },
});

interface LineProps {
  children: string;
  style?: (typeof styles)[keyof typeof styles];
}

function Line({ children, style }: LineProps) {
  if (!children.trim()) return null;

  return (
    <Text style={style ?? {}} hyphenationCallback={keepWhole}>
      {children}
    </Text>
  );
}

interface RowProps {
  side: ReactNode;
  children: ReactNode;
}

function Row({ side, children }: RowProps) {
  return (
    <View style={styles.row}>
      <View style={styles.side}>{side}</View>
      <View style={styles.main}>{children}</View>
    </View>
  );
}

const Banner: FC<TemplatesProps> = ({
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
    { key: "location", label: personalInfo.location, href: "" },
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

  const section = (
    id: SectionId,
    title: string,
    gap: number,
    entries: { key: string; text: string[]; node: ReactNode }[],
  ) => (
    <Entries
      key={id}
      style={styles.section}
      title={<Text style={styles.sectionTitle}>{title}</Text>}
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
      10,
      works.map((work) => ({
        key: work.id,
        text: [
          work.company,
          work.role,
          ...work.points.map((point) => point.description),
        ],
        node: (
          <Row
            side={
              <>
                <Line style={styles.soft}>
                  {joinFilled(
                    [
                      work.startDate,
                      work.currentlyWorking
                        ? translations.present
                        : work.endDate,
                    ],
                    " – ",
                  )}
                </Line>
                <Line style={styles.soft}>{work.location}</Line>
              </>
            }
          >
            <Line style={styles.strong}>{work.company}</Line>
            <Line>{work.role}</Line>
            {work.points
              .filter((point) => point.description.trim())
              .map((point) => (
                <View key={point.id} style={styles.point}>
                  <Text style={styles.bullet}>•</Text>
                  <Text style={styles.main} hyphenationCallback={keepWhole}>
                    {point.description}
                  </Text>
                </View>
              ))}
          </Row>
        ),
      })),
    ),
    skills: section(
      "skills",
      translations.skills,
      3,
      skills.map((skill) => ({
        key: skill.id,
        text: [skill.name, skill.description],
        node: (
          <Row side={<Line style={styles.strong}>{skill.name}</Line>}>
            <Line>{skill.description}</Line>
          </Row>
        ),
      })),
    ),
    languages: section(
      "languages",
      translations.languages,
      3,
      languages.map((item) => ({
        key: item.id,
        text: [item.name],
        node: (
          <Row side={<Line style={styles.strong}>{item.name}</Line>}>
            <Line>{item.level}</Line>
          </Row>
        ),
      })),
    ),
    education: section(
      "education",
      translations.education,
      8,
      education.map((item) => ({
        key: item.id,
        text: [item.institution, item.degree],
        node: (
          <Row side={<Line style={styles.soft}>{item.date}</Line>}>
            <Line style={styles.strong}>{item.institution}</Line>
            <Line>{item.degree}</Line>
          </Row>
        ),
      })),
    ),
    certifications: section(
      "certifications",
      translations.certifications,
      8,
      certifications.map((item) => ({
        key: item.id,
        text: [item.name, item.description],
        node: (
          <Row side={<Line style={styles.soft}>{item.date}</Line>}>
            <Line style={styles.strong}>{item.name}</Line>
            <Line>{item.description}</Line>
          </Row>
        ),
      })),
    ),
    projects: section(
      "projects",
      translations.projects,
      8,
      projects.map((project) => ({
        key: project.id,
        text: [project.name, project.description],
        node: (
          <Row side={<Line style={styles.strong}>{project.name}</Line>}>
            <Line>{project.description}</Line>
            {project.link.trim() && (
              <Text hyphenationCallback={keepWhole}>
                <Link href={ensureProtocol(project.link)} style={styles.link}>
                  {cleanUrl(project.link)}
                </Link>
              </Text>
            )}
          </Row>
        ),
      })),
    ),
    hobbies:
      hobbies.trim() &&
      section("hobbies", translations.hobbies, 0, [
        { key: "hobbies", text: [hobbies], node: <Line>{hobbies}</Line> },
      ]),
  };

  return (
    <Document
      title={personalInfo.name}
      author={personalInfo.name}
      language={language}
    >
      <Page size="A4" style={[styles.page, { fontFamily: font }]}>
        <View style={styles.banner}>
          <Line style={styles.name}>{personalInfo.name}</Line>
          <Line style={styles.jobTitle}>{personalInfo.jobTitle}</Line>
          {contacts.length > 0 && (
            <View style={styles.contacts}>
              {contacts.map((contact) => (
                <Text key={contact.key} hyphenationCallback={keepWhole}>
                  {contact.href ? (
                    <Link href={contact.href} style={styles.contactLink}>
                      {contact.label}
                    </Link>
                  ) : (
                    contact.label
                  )}
                </Text>
              ))}
            </View>
          )}
        </View>

        <Line style={styles.summary}>{personalInfo.summary}</Line>

        {sections.map((id) => content[id])}
      </Page>
    </Document>
  );
};

export default Banner;
