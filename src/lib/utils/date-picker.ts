import { DateObject } from "react-multi-date-picker";

export const toDate = (value: DateObject | null): Date | null =>
  value ? value.toDate() : null;

export const toDateObject = (value: Date | null | undefined): DateObject | undefined =>
  value ? new DateObject(value) : undefined;