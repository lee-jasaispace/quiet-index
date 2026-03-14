import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.PUBLIC_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.PUBLIC_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Book = {
  id: string;
  title: string;
  author: string;
  year: number | null;
  seminar: string | null;
  note: string | null;
  author_pin: { lat: number; lng: number; place: string } | null;
  setting_pins: { lat: number; lng: number; place: string }[];
  created_at?: string;
};