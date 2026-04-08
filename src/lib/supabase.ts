import { createClient } from '@supabase/supabase-js'

export type Database = {
  public: {
    Tables: {
      categories: {
        Row: { id: string; name: string; slug: string; created_at: string }
        Insert: { name: string; slug: string; }
        Update: { name?: string; slug?: string; }
      }
      products: {
        Row: { id: string; name: string; description: string | null; price: number; condition: string | null; stock_status: string; is_featured: boolean; is_visible: boolean; category_id: string | null; created_at: string }
        Insert: { name: string; description?: string; price: number; condition?: string; stock_status?: string; is_featured?: boolean; is_visible?: boolean; category_id?: string; }
        Update: { name?: string; description?: string; price?: number; condition?: string; stock_status?: string; is_featured?: boolean; is_visible?: boolean; category_id?: string; }
      }
      product_images: {
        Row: { id: string; product_id: string; image_url: string; created_at: string }
        Insert: { product_id: string; image_url: string; }
        Update: { product_id?: string; image_url?: string; }
      }
      offers: {
        Row: { id: string; title: string; description: string | null; is_active: boolean; created_at: string }
        Insert: { title: string; description?: string; is_active?: boolean; }
        Update: { title?: string; description?: string; is_active?: boolean; }
      }
      product_offers: {
        Row: { id: string; product_id: string; offer_id: string; created_at: string }
        Insert: { product_id: string; offer_id: string; }
        Update: { product_id?: string; offer_id?: string; }
      }
    }
  }
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey)
