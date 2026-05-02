import { createClient, SupabaseClient } from '@supabase/supabase-js'

// Lazy initialization - client created on first use, not at module load time
let cachedClient: SupabaseClient | null = null;

function getSupabaseUrl(): string {
  return process.env.NEXT_PUBLIC_SUPABASE_URL || '';
}

function getSupabaseAnonKey(): string {
  return process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';
}

export function getSupabaseClient(): SupabaseClient {
  if (cachedClient) {
    return cachedClient;
  }

  const supabaseUrl = getSupabaseUrl();
  const supabaseAnonKey = getSupabaseAnonKey();
  
  // During build time, don't fail - use placeholder
  if (!supabaseUrl || !supabaseAnonKey) {
    if (process.env.NODE_ENV === 'production' && process.env.VERCEL === 'true') {
      console.warn('Supabase credentials not set during build - using placeholder');
    }
    // Create client with placeholder values - actual calls will fail with proper error
    cachedClient = createClient('https://placeholder.supabase.co', 'placeholder-key');
    return cachedClient;
  }
  
  cachedClient = createClient(supabaseUrl, supabaseAnonKey);
  return cachedClient;
}

// Export supabase with lazy initialization for backward compatibility
export const supabase = {
  get auth() { return getSupabaseClient().auth; },
  get from() { return getSupabaseClient().from.bind(getSupabaseClient()); },
  get rpc() { return getSupabaseClient().rpc.bind(getSupabaseClient()); },
} as Pick<SupabaseClient, 'auth' | 'from' | 'rpc'>;

// Re-export types
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

// Auth helpers
export async function signUp(email: string, password: string, name: string) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        name,
      },
    },
  })
  return { data, error }
}

export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })
  return { data, error }
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  return { error }
}

export async function getCurrentUser() {
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

// Database types for Supabase
export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          name: string
          avatar_url: string | null
          plan: 'starter' | 'pro' | 'elite' | 'enterprise'
          stripe_customer_id: string | null
          created_at: string
        }
        Insert: {
          id?: string
          email: string
          name: string
          avatar_url?: string | null
          plan?: 'starter' | 'pro' | 'elite' | 'enterprise'
          stripe_customer_id?: string | null
        }
      }
      leads: {
        Row: {
          id: string
          user_id: string
          name: string
          email: string
          phone: string | null
          company: string
          job_title: string
          industry: string
          employee_count: number | null
          annual_revenue: number | null
          website: string | null
          location: string | null
          linkedin_url: string | null
          score: number
          status: 'new' | 'contacted' | 'qualified' | 'proposal' | 'negotiation' | 'won' | 'lost'
          source: 'google_places' | 'apollo' | 'linkedin' | 'builtwith' | 'semrush' | 'manual' | 'referral'
          tags: string[]
          notes: string | null
          last_contacted_at: string | null
          created_at: string
          updated_at: string
        }
      }
      campaigns: {
        Row: {
          id: string
          user_id: string
          name: string
          description: string | null
          industry: 'restaurant' | 'hotel' | 'ecommerce' | 'healthcare' | 'real_estate' | 'saas' | 'other'
          status: 'draft' | 'active' | 'paused' | 'completed'
          channels: string[]
          created_at: string
          updated_at: string
        }
      }
      funnels: {
        Row: {
          id: string
          user_id: string
          name: string
          industry: 'restaurant' | 'hotel' | 'ecommerce' | 'healthcare' | 'real_estate' | 'saas' | 'other'
          pages: Json
          status: 'active' | 'paused' | 'draft'
          created_at: string
        }
      }
    }
  }
}