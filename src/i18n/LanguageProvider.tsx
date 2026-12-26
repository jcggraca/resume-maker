import type { FC } from "react";
import { useEffect } from "react";
import { IntlProvider } from "react-intl";
import { useLocale } from "../store/settingStore";
import { locales } from "./locales";

interface LanguageProviderProps {
  children: React.ReactNode;
}

const LanguageProvider: FC<LanguageProviderProps> = ({ children }) => {
  const locale = useLocale();

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <IntlProvider locale={locale} messages={locales[locale]}>
      {children}
    </IntlProvider>
  );
};

export default LanguageProvider;
