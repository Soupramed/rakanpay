import { MEDIA_BUCKET, SUPABASE_URL } from "./config";

/** URL publik untuk objek di bucket media, atau undefined bila path kosong. */
export function publicMediaUrl(path: string | null | undefined): string | undefined {
  if (!path) return undefined;
  if (/^https?:\/\//.test(path)) return path;
  return `${SUPABASE_URL}/storage/v1/object/public/${MEDIA_BUCKET}/${path}`;
}
