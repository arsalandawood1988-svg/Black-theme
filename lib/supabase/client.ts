import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          first_name: string;
          last_name: string;
          gender: 'male' | 'female';
          date_of_birth: string;
          phone: string | null;
          photo_url: string | null;
          marital_status: 'never_married' | 'divorced' | 'widowed' | null;
          education: string | null;
          profession: string | null;
          income_range: string | null;
          height_cm: number | null;
          weight_kg: number | null;
          city: string | null;
          country: string;
          nationality: string;
          religion: string;
          sect: string | null;
          mother_tongue: string | null;
          about_me: string | null;
          partner_preference: string | null;
          family_details: string | null;
          is_verified: boolean;
          is_premium: boolean;
          membership_plan: string | null;
          membership_expires: string | null;
          profile_views: number;
          is_active: boolean;
          is_visible: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          first_name: string;
          last_name: string;
          gender: 'male' | 'female';
          date_of_birth: string;
          phone?: string | null;
          photo_url?: string | null;
          marital_status?: 'never_married' | 'divorced' | 'widowed' | null;
          education?: string | null;
          profession?: string | null;
          income_range?: string | null;
          height_cm?: number | null;
          weight_kg?: number | null;
          city?: string | null;
          country?: string;
          nationality?: string;
          religion?: string;
          sect?: string | null;
          mother_tongue?: string | null;
          about_me?: string | null;
          partner_preference?: string | null;
          family_details?: string | null;
          is_verified?: boolean;
          is_premium?: boolean;
          membership_plan?: string | null;
          membership_expires?: string | null;
          profile_views?: number;
          is_active?: boolean;
          is_visible?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          first_name?: string;
          last_name?: string;
          gender?: 'male' | 'female';
          date_of_birth?: string;
          phone?: string | null;
          photo_url?: string | null;
          marital_status?: 'never_married' | 'divorced' | 'widowed' | null;
          education?: string | null;
          profession?: string | null;
          income_range?: string | null;
          height_cm?: number | null;
          weight_kg?: number | null;
          city?: string | null;
          country?: string;
          nationality?: string;
          religion?: string;
          sect?: string | null;
          mother_tongue?: string | null;
          about_me?: string | null;
          partner_preference?: string | null;
          family_details?: string | null;
          is_verified?: boolean;
          is_premium?: boolean;
          membership_plan?: string | null;
          membership_expires?: string | null;
          profile_views?: number;
          is_active?: boolean;
          is_visible?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      favorites: {
        Row: {
          id: string;
          user_id: string;
          favorite_profile_id: string;
          created_at: string;
        };
        Insert: {
          user_id: string;
          favorite_profile_id: string;
          created_at?: string;
        };
      };
      interest_requests: {
        Row: {
          id: string;
          sender_id: string;
          receiver_id: string;
          message: string | null;
          status: 'pending' | 'accepted' | 'declined' | 'blocked';
          created_at: string;
        };
        Insert: {
          sender_id: string;
          receiver_id: string;
          message?: string | null;
          status?: 'pending' | 'accepted' | 'declined' | 'blocked';
          created_at?: string;
        };
      };
      messages: {
        Row: {
          id: string;
          sender_id: string;
          receiver_id: string;
          content: string;
          is_read: boolean;
          created_at: string;
        };
        Insert: {
          sender_id: string;
          receiver_id: string;
          content: string;
          is_read?: boolean;
          created_at?: string;
        };
      };
      success_stories: {
        Row: {
          id: string;
          groom_name: string;
          bride_name: string;
          groom_photo: string | null;
          bride_photo: string | null;
          couple_photo: string | null;
          story: string;
          wedding_date: string | null;
          location: string | null;
          is_featured: boolean;
          display_order: number;
          created_at: string;
          updated_at: string;
        };
      };
      testimonials: {
        Row: {
          id: string;
          author_name: string;
          author_photo: string | null;
          location: string | null;
          rating: number;
          testimonial: string;
          is_featured: boolean;
          display_order: number;
          created_at: string;
        };
      };
    };
  };
};

export type Profile = Database['public']['Tables']['profiles']['Row'];
export type ProfileInsert = Database['public']['Tables']['profiles']['Insert'];
export type ProfileUpdate = Database['public']['Tables']['profiles']['Update'];
export type Favorite = Database['public']['Tables']['favorites']['Row'];
export type InterestRequest = Database['public']['Tables']['interest_requests']['Row'];
export type Message = Database['public']['Tables']['messages']['Row'];
export type SuccessStory = Database['public']['Tables']['success_stories']['Row'];
export type Testimonial = Database['public']['Tables']['testimonials']['Row'];
