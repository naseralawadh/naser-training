import { supabase } from "./supabase";

const SIZE = 512;
const MAX_FILE = 10 * 1024 * 1024;
const bucket = () => supabase().storage.from("profile-photos");
const pathOf = (accountId: string) => `${accountId}/photo.jpg`;

/** Crops the middle square and makes it small. Redrawing also drops hidden data such as the place it was taken. */
export async function preparePhoto(file: File): Promise<Blob | null> {
  if (!file.type.startsWith("image/") || file.size > MAX_FILE) return null;
  try {
    const image = await createImageBitmap(file);
    const side = Math.min(image.width, image.height);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = SIZE;
    const context = canvas.getContext("2d")!;
    context.fillStyle = "#fff";
    context.fillRect(0, 0, SIZE, SIZE);
    context.drawImage(image, (image.width - side) / 2, (image.height - side) / 2, side, side, 0, 0, SIZE, SIZE);
    image.close();
    return await new Promise((done) => canvas.toBlob(done, "image/jpeg", 0.85));
  } catch {
    return null;
  }
}

/** The bucket is private, so the photo is fetched with the account's own access. Null when it can't be read. */
async function download(path: string) {
  const { data } = await bucket().download(path);
  return data && URL.createObjectURL(data);
}

export async function getOwnPhoto(accountId: string) {
  const { data } = await bucket().list(accountId);
  return data?.length ? download(pathOf(accountId)) : null;
}

/** For managers: photos by employee id. */
export async function getEmployeePhotos(): Promise<Record<string, string>> {
  const { data } = await supabase().rpc("list_employee_photos");
  const rows = (data ?? []) as { employee_id: number; path: string }[];
  const photos = await Promise.all(rows.map(async (row) => [String(row.employee_id), await download(row.path)] as const));
  return Object.fromEntries(photos.filter((photo): photo is [string, string] => Boolean(photo[1])));
}

/** Both return true when it worked. */
export async function uploadPhoto(accountId: string, photo: Blob) {
  const { error } = await bucket().upload(pathOf(accountId), photo, { contentType: "image/jpeg", cacheControl: "0", upsert: true });
  return !error;
}

export async function deletePhoto(accountId: string) {
  const { error } = await bucket().remove([pathOf(accountId)]);
  return !error;
}
