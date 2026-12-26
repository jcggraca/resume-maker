import type { Locale } from "../utils/types";
import en from "./en.json";
import pt from "./pt.json";

export const locales: Record<Locale, typeof en> = { en, pt };
