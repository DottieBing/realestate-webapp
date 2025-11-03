import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database types
export interface Profile {
  id: string
  full_name: string
  avatar_url?: string
  role: 'user' | 'admin'
  created_at: string
  updated_at: string
}

export interface Property {
  id: string
  title: string
  description: string
  price: number
  location: string
  property_type: 'house' | 'apartment' | 'condo' | 'land'
  listing_type: 'sale' | 'rent'
  bedrooms?: number
  bathrooms?: number
  area?: number
  images: string[]
  features: string[]
  listed_by: string
  is_featured: boolean
  status: 'active' | 'sold' | 'rented' | 'inactive'
  created_at: string
  updated_at: string
  profiles?: Profile
}

export interface Message {
  id: string
  sender_id: string
  receiver_id: string
  property_id?: string
  content: string
  is_read: boolean
  created_at: string
  sender?: Profile
  receiver?: Profile
  property?: Property
}