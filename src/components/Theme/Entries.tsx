import type { ReactNode } from "react";
import type { Styles } from "@react-pdf/renderer";
import { View } from "@react-pdf/renderer";

type Style = Styles[string];

interface Entry {
  key: string;
  node: ReactNode;
  text: string[];
}

interface EntriesProps {
  title: ReactNode;
  entries: Entry[];
  style?: Style;
  titleWidth?: number;
}

const CHARACTERS_PER_LINE = 90;
const MAX_LINES_KEPT_TOGETHER = 25;

function fitsTogether(text: string[]): boolean {
  const lines = text
    .flatMap((value) => value.split("\n"))
    .reduce(
      (total, line) =>
        total + Math.max(1, Math.ceil(line.length / CHARACTERS_PER_LINE)),
      0,
    );
  return lines <= MAX_LINES_KEPT_TOGETHER;
}

export default function Entries({
  title,
  entries,
  style,
  titleWidth,
}: EntriesProps) {
  const [first, ...rest] = entries;
  if (!first) return null;

  return (
    <View style={style}>
      <View
        wrap={!fitsTogether(first.text)}
        style={titleWidth ? { flexDirection: "row" } : {}}
      >
        {titleWidth ? (
          <View style={{ width: titleWidth }}>{title}</View>
        ) : (
          title
        )}
        {titleWidth ? (
          <View style={{ flex: 1 }}>{first.node}</View>
        ) : (
          first.node
        )}
      </View>
      {rest.map((entry) => (
        <View
          key={entry.key}
          wrap={!fitsTogether(entry.text)}
          style={{ marginLeft: titleWidth ?? 0 }}
        >
          {entry.node}
        </View>
      ))}
    </View>
  );
}
