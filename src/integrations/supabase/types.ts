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
      blog_posts: {
        Row: {
          author_id: string | null
          content_html: string
          cover_image_url: string | null
          created_at: string
          id: string
          published: boolean
          published_at: string
          slug: string
          summary: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          content_html: string
          cover_image_url?: string | null
          created_at?: string
          id?: string
          published?: boolean
          published_at?: string
          slug: string
          summary?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          author_id?: string | null
          content_html?: string
          cover_image_url?: string | null
          created_at?: string
          id?: string
          published?: boolean
          published_at?: string
          slug?: string
          summary?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      chat_messages: {
        Row: {
          content: string
          created_at: string
          id: string
          sender: string
          session_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          sender: string
          session_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          sender?: string
          session_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_session_id_fkey"
            columns: ["session_id"]
            isOneToOne: false
            referencedRelation: "chat_sessions"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_sessions: {
        Row: {
          created_at: string
          id: string
          session_token: string
          status: string
          updated_at: string
          visitor_email: string | null
          visitor_name: string | null
          visitor_phone: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          session_token?: string
          status?: string
          updated_at?: string
          visitor_email?: string | null
          visitor_name?: string | null
          visitor_phone?: string | null
        }
        Update: {
          created_at?: string
          id?: string
          session_token?: string
          status?: string
          updated_at?: string
          visitor_email?: string | null
          visitor_name?: string | null
          visitor_phone?: string | null
        }
        Relationships: []
      }
      contact_submissions: {
        Row: {
          citizenship_status: string | null
          created_at: string
          email: string
          first_name: string
          has_itin: string | null
          id: string
          last_name: string
          loan_type: string
          message: string | null
          phone: string
        }
        ComputedFields: never
        Insert: {
          citizenship_status?: string | null
          created_at?: string
          email: string
          first_name: string
          has_itin?: string | null
          id?: string
          last_name: string
          loan_type: string
          message?: string | null
          phone: string
        }
        Update: {
          citizenship_status?: string | null
          created_at?: string
          email?: string
          first_name?: string
          has_itin?: string | null
          id?: string
          last_name?: string
          loan_type?: string
          message?: string | null
          phone?: string
        }
        Relationships: []
      }
      fix_flip_applications: {
        Row: {
          arv: string | null
          company: string | null
          created_at: string
          credit_score: string
          email: string
          first_name: string
          flip_experience: string
          id: string
          last_name: string
          loan_purpose: string
          notes: string | null
          phone: string
          properties_owned: string | null
          property_city: string | null
          property_state: string
          purchase_price: string | null
          rehab_budget: string | null
          status: string
          timeline: string
        }
        ComputedFields: never
        Insert: {
          arv?: string | null
          company?: string | null
          created_at?: string
          credit_score: string
          email: string
          first_name: string
          flip_experience: string
          id?: string
          last_name: string
          loan_purpose: string
          notes?: string | null
          phone: string
          properties_owned?: string | null
          property_city?: string | null
          property_state: string
          purchase_price?: string | null
          rehab_budget?: string | null
          status?: string
          timeline: string
        }
        Update: {
          arv?: string | null
          company?: string | null
          created_at?: string
          credit_score?: string
          email?: string
          first_name?: string
          flip_experience?: string
          id?: string
          last_name?: string
          loan_purpose?: string
          notes?: string | null
          phone?: string
          properties_owned?: string | null
          property_city?: string | null
          property_state?: string
          purchase_price?: string | null
          rehab_budget?: string | null
          status?: string
          timeline?: string
        }
        Relationships: []
      }
      notary_bookings: {
        Row: {
          company: string | null
          created_at: string
          email: string
          id: string
          location: string
          name: string
          notes: string | null
          package_type: string
          phone: string
          signers: number | null
          signing_date: string
          signing_time: string
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          created_at?: string
          email: string
          id?: string
          location: string
          name: string
          notes?: string | null
          package_type: string
          phone: string
          signers?: number | null
          signing_date: string
          signing_time: string
        }
        Update: {
          company?: string | null
          created_at?: string
          email?: string
          id?: string
          location?: string
          name?: string
          notes?: string | null
          package_type?: string
          phone?: string
          signers?: number | null
          signing_date?: string
          signing_time?: string
        }
        Relationships: []
      }
      qa_items: {
        Row: {
          answer: string
          approved: boolean
          asker_name: string | null
          created_at: string
          id: string
          question: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          answer: string
          approved?: boolean
          asker_name?: string | null
          created_at?: string
          id?: string
          question: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          answer?: string
          approved?: boolean
          asker_name?: string | null
          created_at?: string
          id?: string
          question?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      tool_events: {
        Row: {
          created_at: string
          detail: NonNullable<Json>
          event: string
          id: string
          page: string
          referrer: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          detail?: NonNullable<Json>
          event: string
          id?: string
          page: string
          referrer?: string
        }
        Update: {
          created_at?: string
          detail?: NonNullable<Json>
          event?: string
          id?: string
          page?: string
          referrer?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      vendor_onboarding_requests: {
        Row: {
          admin_notes: string | null
          company: string
          company_type: string
          contact_name: string
          created_at: string
          email: string
          eo_min_coverage: string | null
          fee_offered: string | null
          id: string
          notes: string | null
          payment_terms: string | null
          phone: string
          portal_url: string | null
          references_needed: number | null
          requested_docs: string[]
          reviewed_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          admin_notes?: string | null
          company: string
          company_type: string
          contact_name: string
          created_at?: string
          email: string
          eo_min_coverage?: string | null
          fee_offered?: string | null
          id?: string
          notes?: string | null
          payment_terms?: string | null
          phone: string
          portal_url?: string | null
          references_needed?: number | null
          requested_docs?: string[]
          reviewed_at?: string | null
          status?: string
        }
        Update: {
          admin_notes?: string | null
          company?: string
          company_type?: string
          contact_name?: string
          created_at?: string
          email?: string
          eo_min_coverage?: string | null
          fee_offered?: string | null
          id?: string
          notes?: string | null
          payment_terms?: string | null
          phone?: string
          portal_url?: string | null
          references_needed?: number | null
          requested_docs?: string[]
          reviewed_at?: string | null
          status?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
