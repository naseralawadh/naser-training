/** True for a real calendar date from 1900 to 2099. 2026-02-31 is not one. */
export function isDate(iso: string) {
  if (!/^(19|20)\d\d-\d\d-\d\d$/.test(iso)) return false;
  const d = new Date(`${iso}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === iso;
}
