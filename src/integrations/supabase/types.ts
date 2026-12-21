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
    PostgrestVersion: "12.2.3 (519615d)"
  }
  public: {
    Tables: {
      audit_logs: {
        Row: {
          action: string
          change_time: string
          changed_by: string | null
          details: Json | null
          id: string
          record_id: string | null
          table_name: string
        }
        Insert: {
          action: string
          change_time?: string
          changed_by?: string | null
          details?: Json | null
          id?: string
          record_id?: string | null
          table_name: string
        }
        Update: {
          action?: string
          change_time?: string
          changed_by?: string | null
          details?: Json | null
          id?: string
          record_id?: string | null
          table_name?: string
        }
        Relationships: [
          {
            foreignKeyName: "audit_logs_changed_by_fkey"
            columns: ["changed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_sample_ranks: {
        Row: {
          created_at: string
          id: string
          rank_1_score: number
          rank_990_score: number
          rank_999_score: number
          updated_at: string
          word_date: string
        }
        Insert: {
          created_at?: string
          id?: string
          rank_1_score: number
          rank_990_score: number
          rank_999_score: number
          updated_at?: string
          word_date: string
        }
        Update: {
          created_at?: string
          id?: string
          rank_1_score?: number
          rank_990_score?: number
          rank_999_score?: number
          updated_at?: string
          word_date?: string
        }
        Relationships: []
      }
      daily_scores: {
        Row: {
          completion_time: string
          created_at: string
          guesses_count: number
          id: string
          user_id: string
          word_date: string
        }
        Insert: {
          completion_time?: string
          created_at?: string
          guesses_count: number
          id?: string
          user_id: string
          word_date: string
        }
        Update: {
          completion_time?: string
          created_at?: string
          guesses_count?: number
          id?: string
          user_id?: string
          word_date?: string
        }
        Relationships: [
          {
            foreignKeyName: "daily_scores_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "daily_scores_word_date_fkey"
            columns: ["word_date"]
            isOneToOne: false
            referencedRelation: "daily_words"
            referencedColumns: ["date"]
          },
        ]
      }
      daily_words: {
        Row: {
          created_at: string
          created_by: string | null
          date: string
          hints: string[] | null
          id: string
          is_active: boolean | null
          word: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          date: string
          hints?: string[] | null
          id?: string
          is_active?: boolean | null
          word: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          date?: string
          hints?: string[] | null
          id?: string
          is_active?: boolean | null
          word?: string
        }
        Relationships: [
          {
            foreignKeyName: "daily_words_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      game_rooms: {
        Row: {
          created_at: string
          created_by: string | null
          guest_creator: string | null
          id: string
          is_active: boolean
          max_players: number
          room_code: string
          word_date: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          guest_creator?: string | null
          id?: string
          is_active?: boolean
          max_players?: number
          room_code: string
          word_date: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          guest_creator?: string | null
          id?: string
          is_active?: boolean
          max_players?: number
          room_code?: string
          word_date?: string
        }
        Relationships: []
      }
      game_sessions: {
        Row: {
          finished_at: string | null
          guesses_count: number | null
          id: string
          is_finished: boolean | null
          started_at: string
          user_id: string
          word_id: string
        }
        Insert: {
          finished_at?: string | null
          guesses_count?: number | null
          id?: string
          is_finished?: boolean | null
          started_at?: string
          user_id: string
          word_id: string
        }
        Update: {
          finished_at?: string | null
          guesses_count?: number | null
          id?: string
          is_finished?: boolean | null
          started_at?: string
          user_id?: string
          word_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "game_sessions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "game_sessions_word_id_fkey"
            columns: ["word_id"]
            isOneToOne: false
            referencedRelation: "daily_words"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          id: string
          is_admin: boolean | null
          username: string
        }
        Insert: {
          created_at?: string
          id: string
          is_admin?: boolean | null
          username: string
        }
        Update: {
          created_at?: string
          id?: string
          is_admin?: boolean | null
          username?: string
        }
        Relationships: []
      }
      rate_limits: {
        Row: {
          action_type: string
          count: number | null
          created_at: string | null
          id: string
          user_id: string | null
          window_start: string | null
        }
        Insert: {
          action_type: string
          count?: number | null
          created_at?: string | null
          id?: string
          user_id?: string | null
          window_start?: string | null
        }
        Update: {
          action_type?: string
          count?: number | null
          created_at?: string | null
          id?: string
          user_id?: string | null
          window_start?: string | null
        }
        Relationships: []
      }
      room_guesses: {
        Row: {
          round_no: number
          created_at: string
          guess_order: number
          guess_word: string
          id: string
          is_correct: boolean
          player_id: string
          rank: number | null
          room_id: string
          similarity: number
        }
        Insert: {
          round_no?: number
          created_at?: string
          guess_order: number
          guess_word: string
          id?: string
          is_correct?: boolean
          player_id: string
          rank?: number | null
          room_id: string
          similarity: number
        }
        Update: {
          round_no?: number
          created_at?: string
          guess_order?: number
          guess_word?: string
          id?: string
          is_correct?: boolean
          player_id?: string
          rank?: number | null
          room_id?: string
          similarity?: number
        }
        Relationships: [
          {
            foreignKeyName: "room_guesses_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "room_players"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "room_guesses_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "game_rooms"
            referencedColumns: ["id"]
          },
        ]
      }
      room_players: {
        Row: {
          guest_id: string | null
          id: string
          is_active: boolean
          joined_at: string
          nickname: string
          room_id: string
          user_id: string | null
        }
        Insert: {
          guest_id?: string | null
          id?: string
          is_active?: boolean
          joined_at?: string
          nickname: string
          room_id: string
          user_id?: string | null
        }
        Update: {
          guest_id?: string | null
          id?: string
          is_active?: boolean
          joined_at?: string
          nickname?: string
          room_id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "room_players_room_id_fkey"
            columns: ["room_id"]
            isOneToOne: false
            referencedRelation: "game_rooms"
            referencedColumns: ["id"]
          },
        ]
      }
      security_audit_logs: {
        Row: {
          action: string
          created_at: string | null
          id: string
          ip_address: unknown
          metadata: Json | null
          resource_id: string | null
          resource_type: string
          user_agent: string | null
          user_id: string | null
        }
        Insert: {
          action: string
          created_at?: string | null
          id?: string
          ip_address?: unknown
          metadata?: Json | null
          resource_id?: string | null
          resource_type: string
          user_agent?: string | null
          user_id?: string | null
        }
        Update: {
          action?: string
          created_at?: string | null
          id?: string
          ip_address?: unknown
          metadata?: Json | null
          resource_id?: string | null
          resource_type?: string
          user_agent?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      user_guesses: {
        Row: {
          created_at: string
          guess_order: number
          guess_word: string
          id: string
          is_correct: boolean
          rank: number | null
          similarity: number
          user_id: string
          word_date: string
        }
        Insert: {
          created_at?: string
          guess_order: number
          guess_word: string
          id?: string
          is_correct?: boolean
          rank?: number | null
          similarity: number
          user_id: string
          word_date: string
        }
        Update: {
          created_at?: string
          guess_order?: number
          guess_word?: string
          id?: string
          is_correct?: boolean
          rank?: number | null
          similarity?: number
          user_id?: string
          word_date?: string
        }
        Relationships: []
      }
      user_stats: {
        Row: {
          best_guess_count: number | null
          best_streak: number | null
          created_at: string
          games_played: number | null
          games_won: number | null
          id: string
          total_guesses: number | null
          updated_at: string
          win_streak: number | null
        }
        Insert: {
          best_guess_count?: number | null
          best_streak?: number | null
          created_at?: string
          games_played?: number | null
          games_won?: number | null
          id: string
          total_guesses?: number | null
          updated_at?: string
          win_streak?: number | null
        }
        Update: {
          best_guess_count?: number | null
          best_streak?: number | null
          created_at?: string
          games_played?: number | null
          games_won?: number | null
          id?: string
          total_guesses?: number | null
          updated_at?: string
          win_streak?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "user_stats_id_fkey"
            columns: ["id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      daily_leaderboards: {
        Row: {
          completion_time: string | null
          guesses_count: number | null
          rank: number | null
          user_id: string | null
          username: string | null
          word_date: string | null
        }
        Relationships: [
          {
            foreignKeyName: "daily_scores_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "daily_scores_word_date_fkey"
            columns: ["word_date"]
            isOneToOne: false
            referencedRelation: "daily_words"
            referencedColumns: ["date"]
          },
        ]
      }
    }
    Functions: {
      set_room_membership: {
        Args: { p_room: string; p_ticket: string; p_guest: string; p_nickname: string; p_active: boolean }
        Returns: Database["public"]["Tables"]["room_players"]["Row"][]
      }
      room_chat: {
        Args: { p_room: string; p_ticket: string; p_request?: string; p_body?: string }
        Returns: { id: number; player_id: string; nickname: string; body: string; sent_at: string }[]
      }
      room_rematch: {
        Args: { p_room: string; p_player: string; p_ticket: string; p_round: number; p_action: string; p_date?: string }
        Returns: { round_no: number; word_date: string; chooser_name: string | null; mine: boolean }[]
      }
      check_rate_limit: {
        Args: {
          _action_type: string
          _max_requests?: number
          _user_id: string
          _window_minutes?: number
        }
        Returns: boolean
      }
      cleanup_guest_player: {
        Args: { p_guest_id: string; p_room_id: string }
        Returns: undefined
      }
      cleanup_old_data: { Args: never; Returns: undefined }
      generate_room_code: { Args: never; Returns: string }
      get_active_word_for_date: {
        Args: { target_date: string }
        Returns: {
          hints: string[]
          word: string
        }[]
      }
      get_leaderboard_for_date: {
        Args: { target_date: string }
        Returns: {
          completion_time: string
          guesses_count: number
          rank: number
          user_id: string
          username: string
        }[]
      }
      get_room_with_players: {
        Args: { room_code_param: string }
        Returns: {
          created_by: string
          guest_creator: string
          guest_id: string
          joined_at: string
          nickname: string
          player_id: string
          room_code: string
          room_id: string
          user_id: string
          word_date: string
        }[]
      }
      get_today_leaderboard: {
        Args: never
        Returns: {
          completion_time: string
          guesses_count: number
          rank: number
          user_id: string
          username: string
        }[]
      }
      get_user_admin_status: { Args: { _user_id: string }; Returns: boolean }
      get_user_daily_score: {
        Args: { target_date: string; user_uuid: string }
        Returns: {
          completion_time: string
          guesses_count: number
        }[]
      }
      leave_room: { Args: { player_id_to_delete: string }; Returns: undefined }
      log_security_event: {
        Args: {
          _action: string
          _metadata?: Json
          _resource_id?: string
          _resource_type: string
          _user_id: string
        }
        Returns: undefined
      }
      refresh_daily_leaderboards: { Args: never; Returns: undefined }
      refresh_leaderboards_for_date: {
        Args: { target_date: string }
        Returns: undefined
      }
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
