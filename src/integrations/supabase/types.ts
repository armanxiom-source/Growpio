export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      admin_users: {
        Row: {
          created_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          user_id?: string
        }
        Relationships: []
      }
      fixed_plan_features: {
        Row: {
          display_order: number
          feature_text: string
          id: string
          plan_id: string
        }
        Insert: {
          display_order?: number
          feature_text: string
          id?: string
          plan_id: string
        }
        Update: {
          display_order?: number
          feature_text?: string
          id?: string
          plan_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "fixed_plan_features_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "fixed_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      fixed_plans: {
        Row: {
          badge_text: string | null
          cta_text: string
          display_order: number
          id: string
          plan_name: string
          price: number
          tagline: string
          updated_at: string
        }
        Insert: {
          badge_text?: string | null
          cta_text?: string
          display_order?: number
          id?: string
          plan_name: string
          price?: number
          tagline?: string
          updated_at?: string
        }
        Update: {
          badge_text?: string | null
          cta_text?: string
          display_order?: number
          id?: string
          plan_name?: string
          price?: number
          tagline?: string
          updated_at?: string
        }
        Relationships: []
      }
      free_services: {
        Row: {
          description: string
          display_order: number
          icon: string
          id: string
          title: string
          unlock_at_reels: number
          updated_at: string
          value_price: number
        }
        Insert: {
          description?: string
          display_order?: number
          icon?: string
          id?: string
          title: string
          unlock_at_reels?: number
          updated_at?: string
          value_price?: number
        }
        Update: {
          description?: string
          display_order?: number
          icon?: string
          id?: string
          title?: string
          unlock_at_reels?: number
          updated_at?: string
          value_price?: number
        }
        Relationships: []
      }
      hero_content: {
        Row: {
          badge_text: string
          cta_primary_link: string
          cta_primary_text: string
          cta_secondary_link: string
          cta_secondary_text: string
          headline: string
          id: string
          subheadline: string
          updated_at: string
        }
        Insert: {
          badge_text?: string
          cta_primary_link?: string
          cta_primary_text?: string
          cta_secondary_link?: string
          cta_secondary_text?: string
          headline?: string
          id?: string
          subheadline?: string
          updated_at?: string
        }
        Update: {
          badge_text?: string
          cta_primary_link?: string
          cta_primary_text?: string
          cta_secondary_link?: string
          cta_secondary_text?: string
          headline?: string
          id?: string
          subheadline?: string
          updated_at?: string
        }
        Relationships: []
      }
      leads: {
        Row: {
          addons: Json
          created_at: string
          email: string | null
          id: string
          long_videos: number
          name: string
          phone: string
          plan_summary: string | null
          reels: number
          source: string | null
          total_amount: number
        }
        Insert: {
          addons?: Json
          created_at?: string
          email?: string | null
          id?: string
          long_videos?: number
          name: string
          phone: string
          plan_summary?: string | null
          reels?: number
          source?: string | null
          total_amount?: number
        }
        Update: {
          addons?: Json
          created_at?: string
          email?: string | null
          id?: string
          long_videos?: number
          name?: string
          phone?: string
          plan_summary?: string | null
          reels?: number
          source?: string | null
          total_amount?: number
        }
        Relationships: []
      }
      plan_builder_settings: {
        Row: {
          id: string
          price_per_long_video: number
          price_per_reel: number
          updated_at: string
        }
        Insert: {
          id?: string
          price_per_long_video?: number
          price_per_reel?: number
          updated_at?: string
        }
        Update: {
          id?: string
          price_per_long_video?: number
          price_per_reel?: number
          updated_at?: string
        }
        Relationships: []
      }
      portfolio_videos: {
        Row: {
          category: string
          display_order: number
          id: string
          is_featured: boolean
          thumbnail_url: string
          title: string
          updated_at: string
          video_type_label: string
          video_url: string
        }
        Insert: {
          category?: string
          display_order?: number
          id?: string
          is_featured?: boolean
          thumbnail_url?: string
          title: string
          updated_at?: string
          video_type_label?: string
          video_url?: string
        }
        Update: {
          category?: string
          display_order?: number
          id?: string
          is_featured?: boolean
          thumbnail_url?: string
          title?: string
          updated_at?: string
          video_type_label?: string
          video_url?: string
        }
        Relationships: []
      }
      premium_addons: {
        Row: {
          description: string
          display_order: number
          icon: string
          id: string
          price: number
          title: string
          updated_at: string
        }
        Insert: {
          description?: string
          display_order?: number
          icon?: string
          id?: string
          price?: number
          title: string
          updated_at?: string
        }
        Update: {
          description?: string
          display_order?: number
          icon?: string
          id?: string
          price?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      site_settings: {
        Row: {
          copyright_text: string
          email: string
          footer_tagline: string
          id: string
          phone: string
          updated_at: string
        }
        Insert: {
          copyright_text?: string
          email?: string
          footer_tagline?: string
          id?: string
          phone?: string
          updated_at?: string
        }
        Update: {
          copyright_text?: string
          email?: string
          footer_tagline?: string
          id?: string
          phone?: string
          updated_at?: string
        }
        Relationships: []
      }
      stats: {
        Row: {
          display_order: number
          id: string
          label: string
          updated_at: string
          value: string
        }
        Insert: {
          display_order?: number
          id?: string
          label: string
          updated_at?: string
          value: string
        }
        Update: {
          display_order?: number
          id?: string
          label?: string
          updated_at?: string
          value?: string
        }
        Relationships: []
      }
      why_us_features: {
        Row: {
          description: string
          display_order: number
          icon: string
          id: string
          title: string
          updated_at: string
        }
        Insert: {
          description?: string
          display_order?: number
          icon?: string
          id?: string
          title: string
          updated_at?: string
        }
        Update: {
          description?: string
          display_order?: number
          icon?: string
          id?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      is_admin: { Args: { _uid: string }; Returns: boolean }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
