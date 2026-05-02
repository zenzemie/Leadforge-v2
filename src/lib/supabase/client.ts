import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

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