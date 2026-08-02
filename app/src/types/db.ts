/**
 * Tipe baris database RakanPay. Ditulis manual agar tidak butuh DB live saat
 * build (bisa diganti hasil `supabase gen types` nanti). Bentuk JSONB memakai
 * tipe publik dari lib/content.ts agar mapping konsisten.
 */
import type { NewsBlock } from "@/lib/content";
import type { IconKey } from "@/lib/site";

export type PublishStatus = "draft" | "published";
export type ContactStatus = "new" | "read" | "done";

export type ProductRow = {
  id: string;
  icon: IconKey;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  tagline: string;
  features: string[];
  steps: { title: string; desc: string }[];
  highlights: { label: string; value: string }[];
  image_path: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
};

export type NewsRow = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  cover: IconKey;
  author: string;
  read_minutes: number;
  content: NewsBlock[];
  thumbnail_path: string | null;
  status: PublishStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
};

export type PromoRow = {
  id: string;
  slug: string;
  title: string;
  description: string;
  tag: string;
  code: string | null;
  long_desc: string;
  mechanism: string[];
  terms: string[];
  banner_path: string | null;
  starts_at: string; // YYYY-MM-DD
  ends_at: string | null; // YYYY-MM-DD
  status: PublishStatus;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
};

export type ContactRow = {
  id: string;
  name: string;
  whatsapp: string;
  email: string | null;
  message: string;
  status: ContactStatus;
  ip: string | null;
  user_agent: string | null;
  created_at: string;
};

export type SocialProof = {
  rating: number;
  reviews: number;
  downloads: string;
  unverified: boolean;
};

export type SettingsRow = {
  id: number;
  play_store_url: string;
  whatsapp: string;
  whatsapp_display: string;
  telegram: string;
  email: string;
  address: string;
  map_lat: number | null;
  map_lng: number | null;
  about_content: string;
  social_proof: SocialProof;
  updated_at: string;
};

type TableShape<Row, Insert> = {
  Row: Row;
  Insert: Insert;
  Update: Partial<Insert>;
  Relationships: [];
};

/** Insert types: kolom generated/optional dibuat opsional. */
type Gen = "id" | "created_at" | "updated_at";

export type Database = {
  public: {
    Tables: {
      products: TableShape<ProductRow, Omit<ProductRow, Gen | "deleted_at"> & Partial<Pick<ProductRow, "deleted_at">>>;
      news: TableShape<NewsRow, Omit<NewsRow, Gen | "deleted_at"> & Partial<Pick<NewsRow, "deleted_at">>>;
      promos: TableShape<PromoRow, Omit<PromoRow, Gen | "deleted_at"> & Partial<Pick<PromoRow, "deleted_at">>>;
      contact_messages: TableShape<ContactRow, Omit<ContactRow, "id" | "created_at">>;
      site_settings: TableShape<SettingsRow, Omit<SettingsRow, "updated_at">>;
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
