import { localIso } from "./dates";
import { isDate } from "./day";
import { latinDigits } from "./digits";
import type { Profile } from "./types";

export type ProfileErrors = Partial<Record<keyof Profile, true>>;

/** Reads the profile fields of a form. The database checks the same rules again. */
export function readProfile(data: FormData): { profile: Profile; errors: ProfileErrors } {
  const value = (name: keyof Profile) => String(data.get(name) ?? "").trim();
  const profile: Profile = {
    name: value("name"),
    department: value("department"),
    birthDate: value("birthDate"),
    phone: latinDigits(value("phone")).replace(/[\s-]/g, ""),
  };
  const errors: ProfileErrors = {};
  if (!profile.name) errors.name = true;
  if (!profile.department) errors.department = true;
  if (!isDate(profile.birthDate) || profile.birthDate >= localIso(new Date())) errors.birthDate = true;
  if (!/^\d{8}$/.test(profile.phone)) errors.phone = true;
  return { profile, errors };
}
