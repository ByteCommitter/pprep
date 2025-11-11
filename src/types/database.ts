export type Profile = {
  id: string
  email: string
  full_name: string | null
  karma_points: number
  free_pyqs_used: number
  last_video_karma_earned_at: string | null
  is_admin: boolean
  created_at: string
}

export type Company = {
  id: string
  name: string
  logo_url: string | null
  description: string | null
  created_at: string
}

export type PYQ = {
  id: string
  company_id: string
  year: number
  title: string
  drive_link: string
  view_count: number
  created_at: string
}

export type Subject = {
  id: string
  name: string
  description: string | null
  thumbnail_url: string | null
  display_order: number
  created_at: string
}

export type Video = {
  id: string
  subject_id: string
  lecture_number: number
  title: string | null
  youtube_url: string
  view_count: number
  created_at: string
}

export type UserPYQPurchase = {
  id: string
  user_id: string
  pyq_id: string
  karma_spent: number
  purchased_at: string
}

export type VideoView = {
  id: string
  user_id: string
  video_id: string
  viewed_at: string
}

export type PYQView = {
  id: string
  user_id: string
  pyq_id: string
  viewed_at: string
}
