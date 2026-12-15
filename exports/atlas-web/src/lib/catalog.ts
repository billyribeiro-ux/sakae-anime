import { sites as encore } from "./encore/sites";
import { sites as racing } from "./racing/sites";
import { sites as field } from "./field/sites";
import { sites as object } from "./object/sites";
import { sites as culture } from "./culture/sites";
export const sites = [...racing, ...field, ...object, ...culture, ...encore];
export const groups = [...new Set(sites.map((s) => s.group))];
export const team = (group: string) =>
  field.some((s) => s.group === group)
    ? "field"
    : object.some((s) => s.group === group)
      ? "object"
      : culture.some((s) => s.group === group)
        ? "culture"
        : encore.some((s) => s.group === group)
          ? "encore"
          : "racing";
