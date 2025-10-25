import { formatDistanceToNowStrict } from "date-fns";
import { fr } from "date-fns/locale";

export function getRelativeDuration(date: Date | string | number): string {
  return formatDistanceToNowStrict(new Date(date), {
    locale: fr,
    addSuffix: false,
  });
}