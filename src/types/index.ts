export interface Profile {
  id: string;
  full_name: string;
  avatar_url: string;
  timezone: string;
  plan: string;
  company: string;
  website: string;
  bio: string;
  created_at: string;
  updated_at: string;
}

export interface ConnectedAccount {
  id: string;
  user_id: string;
  platform: 'instagram' | 'linkedin';
  account_name: string;
  account_handle: string;
  account_id: string;
  avatar_url: string;
  is_active: boolean;
  followers_count: number;
  following_count: number;
  posts_count: number;
  created_at: string;
}

export interface Post {
  id: string;
  user_id: string;
  category_id: string | null;
  title: string;
  caption: string;
  hashtags: string[];
  platform: 'instagram' | 'linkedin' | 'both';
  status: 'draft' | 'scheduled' | 'published' | 'failed' | 'pending_approval';
  scheduled_at: string | null;
  published_at: string | null;
  post_type: 'text' | 'image' | 'carousel' | 'video' | 'story' | 'reel';
  link_url: string;
  is_recurring: boolean;
  recurrence_pattern: string;
  ai_generated: boolean;
  approval_status: 'not_required' | 'pending' | 'approved' | 'rejected';
  created_at: string;
  updated_at: string;
}

export interface MediaItem {
  id: string;
  user_id: string;
  file_name: string;
  file_url: string;
  thumbnail_url: string;
  file_type: 'image' | 'video';
  mime_type: string;
  file_size_bytes: number;
  width: number;
  height: number;
  alt_text: string;
  tags: string[];
  created_at: string;
}

export interface PostAnalytics {
  id: string;
  post_id: string;
  platform: string;
  likes_count: number;
  comments_count: number;
  shares_count: number;
  saves_count: number;
  reach: number;
  impressions: number;
  clicks: number;
  engagement_rate: number;
  recorded_at: string;
}

export interface Notification {
  id: string;
  user_id: string;
  type: string;
  title: string;
  message: string;
  post_id: string | null;
  is_read: boolean;
  created_at: string;
}

export interface TeamMember {
  id: string;
  owner_id: string;
  member_id: string | null;
  email: string;
  role: 'admin' | 'editor' | 'client' | 'viewer';
  status: 'pending' | 'active' | 'inactive';
  invited_at: string;
  joined_at: string | null;
}

export interface HashtagSet {
  id: string;
  user_id: string;
  name: string;
  hashtags: string[];
  platform: string;
  created_at: string;
}

export interface CaptionTemplate {
  id: string;
  user_id: string;
  name: string;
  content: string;
  platform: string;
  created_at: string;
}

export interface PostCategory {
  id: string;
  user_id: string;
  name: string;
  color: string;
  created_at: string;
}
