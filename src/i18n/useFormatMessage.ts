import type { MessageDescriptor } from "react-intl";
import { useIntl } from "react-intl";

export function useFormatMessage() {
  const intl = useIntl();
  return (msg: MessageDescriptor, values?: Record<string, string | number>) =>
    intl.formatMessage(msg, values);
}
