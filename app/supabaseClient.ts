import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://xcbxbyypwbztiwcooqtv.supabase.co";
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhjYnhieXlwd2J6dGl3Y29vcXR2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY0NjkwOTMsImV4cCI6MjA4MjA0NTA5M30.UaMMFh1YysWNkicHH6nslOpoGHha7WrklybAb7YC6H4";

export const supabase = createClient(
  supabaseUrl,
  supabaseAnonKey
);
