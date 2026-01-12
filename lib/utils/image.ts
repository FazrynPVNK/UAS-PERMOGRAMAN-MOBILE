const SUPABASE_URL = "https://xcbxbyypwbztiwcooqtv.supabase.co";
const BUCKET = "image";

export const getImageUrl = (path: string) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;

  return `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${path}`;
};
