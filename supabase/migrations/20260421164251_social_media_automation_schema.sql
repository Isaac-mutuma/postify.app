/*
  # Social Media Automation System - Full Schema

  ## Overview
  Complete database schema for a Buffer/Hootsuite-like social media automation platform
  supporting Instagram and LinkedIn.

  ## Tables Created
  1. `profiles` - Extended user profiles (name, avatar, timezone, plan)
  2. `connected_accounts` - Instagram/LinkedIn OAuth accounts per user
  3. `post_categories` - Content categories/tags for organization
  4. `hashtag_sets` - Saved hashtag collections
  5. `caption_templates` - Reusable caption templates
  6. `media_library` - Uploaded images/videos
  7. `posts` - Scheduled and published posts
  8. `post_media` - Junction: media attached to posts
  9. `post_account_targets` - Which accounts a post targets
  10. `post_analytics` - Engagement metrics per post
  11. `notifications` - In-app notifications
  12. `team_members` - Team collaboration with roles
  13. `content_queues` - Automated posting queues

  ## Security
  - RLS enabled on all tables
  - Policies restrict data to authenticated owners
  - Team members get scoped access
*/

-- ─── profiles ───────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL DEFAULT '',
  avatar_url text DEFAULT '',
  timezone text NOT NULL DEFAULT 'UTC',
  plan text NOT NULL DEFAULT 'free',
  company text DEFAULT '',
  website text DEFAULT '',
  bio text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- ─── connected_accounts ─────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS connected_accounts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  platform text NOT NULL CHECK (platform IN ('instagram', 'linkedin')),
  account_name text NOT NULL DEFAULT '',
  account_handle text NOT NULL DEFAULT '',
  account_id text NOT NULL DEFAULT '',
  avatar_url text DEFAULT '',
  access_token text DEFAULT '',
  refresh_token text DEFAULT '',
  token_expires_at timestamptz,
  is_active boolean DEFAULT true,
  followers_count integer DEFAULT 0,
  following_count integer DEFAULT 0,
  posts_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE connected_accounts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own connected accounts"
  ON connected_accounts FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own connected accounts"
  ON connected_accounts FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own connected accounts"
  ON connected_accounts FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own connected accounts"
  ON connected_accounts FOR DELETE TO authenticated
  USING (auth.uid() = user_id);

-- ─── post_categories ────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS post_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  color text NOT NULL DEFAULT '#0d9488',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE post_categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own categories"
  ON post_categories FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own categories"
  ON post_categories FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own categories"
  ON post_categories FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own categories"
  ON post_categories FOR DELETE TO authenticated
  USING (auth.uid() = user_id);

-- ─── hashtag_sets ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS hashtag_sets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  hashtags text[] NOT NULL DEFAULT '{}',
  platform text DEFAULT 'instagram',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE hashtag_sets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own hashtag sets"
  ON hashtag_sets FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own hashtag sets"
  ON hashtag_sets FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own hashtag sets"
  ON hashtag_sets FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own hashtag sets"
  ON hashtag_sets FOR DELETE TO authenticated
  USING (auth.uid() = user_id);

-- ─── caption_templates ──────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS caption_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  content text NOT NULL,
  platform text DEFAULT 'both',
  category_id uuid REFERENCES post_categories(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE caption_templates ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own templates"
  ON caption_templates FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own templates"
  ON caption_templates FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own templates"
  ON caption_templates FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own templates"
  ON caption_templates FOR DELETE TO authenticated
  USING (auth.uid() = user_id);

-- ─── media_library ───────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS media_library (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  file_name text NOT NULL,
  file_url text NOT NULL,
  thumbnail_url text DEFAULT '',
  file_type text NOT NULL CHECK (file_type IN ('image', 'video')),
  mime_type text DEFAULT '',
  file_size_bytes bigint DEFAULT 0,
  width integer DEFAULT 0,
  height integer DEFAULT 0,
  duration_seconds integer DEFAULT 0,
  alt_text text DEFAULT '',
  tags text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE media_library ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own media"
  ON media_library FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own media"
  ON media_library FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own media"
  ON media_library FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own media"
  ON media_library FOR DELETE TO authenticated
  USING (auth.uid() = user_id);

-- ─── posts ───────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  category_id uuid REFERENCES post_categories(id) ON DELETE SET NULL,
  title text DEFAULT '',
  caption text NOT NULL DEFAULT '',
  hashtags text[] DEFAULT '{}',
  platform text NOT NULL CHECK (platform IN ('instagram', 'linkedin', 'both')),
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'scheduled', 'published', 'failed', 'pending_approval')),
  scheduled_at timestamptz,
  published_at timestamptz,
  post_type text NOT NULL DEFAULT 'image' CHECK (post_type IN ('text', 'image', 'carousel', 'video', 'story', 'reel')),
  link_url text DEFAULT '',
  link_title text DEFAULT '',
  is_recurring boolean DEFAULT false,
  recurrence_pattern text DEFAULT '',
  ai_generated boolean DEFAULT false,
  notes text DEFAULT '',
  approval_status text DEFAULT 'not_required' CHECK (approval_status IN ('not_required', 'pending', 'approved', 'rejected')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own posts"
  ON posts FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own posts"
  ON posts FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own posts"
  ON posts FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own posts"
  ON posts FOR DELETE TO authenticated
  USING (auth.uid() = user_id);

-- ─── post_media ──────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS post_media (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  media_id uuid NOT NULL REFERENCES media_library(id) ON DELETE CASCADE,
  sort_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE post_media ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view post media for own posts"
  ON post_media FOR SELECT TO authenticated
  USING (
    EXISTS (SELECT 1 FROM posts WHERE posts.id = post_media.post_id AND posts.user_id = auth.uid())
  );

CREATE POLICY "Users can insert post media for own posts"
  ON post_media FOR INSERT TO authenticated
  WITH CHECK (
    EXISTS (SELECT 1 FROM posts WHERE posts.id = post_media.post_id AND posts.user_id = auth.uid())
  );

CREATE POLICY "Users can delete post media for own posts"
  ON post_media FOR DELETE TO authenticated
  USING (
    EXISTS (SELECT 1 FROM posts WHERE posts.id = post_media.post_id AND posts.user_id = auth.uid())
  );

-- ─── post_account_targets ────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS post_account_targets (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  account_id uuid NOT NULL REFERENCES connected_accounts(id) ON DELETE CASCADE,
  platform_post_id text DEFAULT '',
  status text DEFAULT 'pending',
  error_message text DEFAULT '',
  published_at timestamptz,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE post_account_targets ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own post targets"
  ON post_account_targets FOR SELECT TO authenticated
  USING (
    EXISTS (SELECT 1 FROM posts WHERE posts.id = post_account_targets.post_id AND posts.user_id = auth.uid())
  );

CREATE POLICY "Users can insert own post targets"
  ON post_account_targets FOR INSERT TO authenticated
  WITH CHECK (
    EXISTS (SELECT 1 FROM posts WHERE posts.id = post_account_targets.post_id AND posts.user_id = auth.uid())
  );

CREATE POLICY "Users can update own post targets"
  ON post_account_targets FOR UPDATE TO authenticated
  USING (
    EXISTS (SELECT 1 FROM posts WHERE posts.id = post_account_targets.post_id AND posts.user_id = auth.uid())
  )
  WITH CHECK (
    EXISTS (SELECT 1 FROM posts WHERE posts.id = post_account_targets.post_id AND posts.user_id = auth.uid())
  );

-- ─── post_analytics ──────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS post_analytics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
  account_id uuid REFERENCES connected_accounts(id) ON DELETE SET NULL,
  platform text NOT NULL,
  likes_count integer DEFAULT 0,
  comments_count integer DEFAULT 0,
  shares_count integer DEFAULT 0,
  saves_count integer DEFAULT 0,
  reach integer DEFAULT 0,
  impressions integer DEFAULT 0,
  clicks integer DEFAULT 0,
  engagement_rate numeric(5,2) DEFAULT 0,
  recorded_at timestamptz DEFAULT now()
);

ALTER TABLE post_analytics ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view analytics for own posts"
  ON post_analytics FOR SELECT TO authenticated
  USING (
    EXISTS (SELECT 1 FROM posts WHERE posts.id = post_analytics.post_id AND posts.user_id = auth.uid())
  );

CREATE POLICY "Users can insert analytics for own posts"
  ON post_analytics FOR INSERT TO authenticated
  WITH CHECK (
    EXISTS (SELECT 1 FROM posts WHERE posts.id = post_analytics.post_id AND posts.user_id = auth.uid())
  );

-- ─── notifications ───────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS notifications (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  type text NOT NULL CHECK (type IN ('post_scheduled', 'post_published', 'post_failed', 'account_disconnected', 'approval_needed', 'team_invite')),
  title text NOT NULL,
  message text NOT NULL DEFAULT '',
  post_id uuid REFERENCES posts(id) ON DELETE SET NULL,
  is_read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own notifications"
  ON notifications FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own notifications"
  ON notifications FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own notifications"
  ON notifications FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ─── team_members ────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS team_members (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  member_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL,
  role text NOT NULL DEFAULT 'editor' CHECK (role IN ('admin', 'editor', 'client', 'viewer')),
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'active', 'inactive')),
  invited_at timestamptz DEFAULT now(),
  joined_at timestamptz
);

ALTER TABLE team_members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Owners can view their team"
  ON team_members FOR SELECT TO authenticated
  USING (auth.uid() = owner_id OR auth.uid() = member_id);

CREATE POLICY "Owners can invite team members"
  ON team_members FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Owners can update team members"
  ON team_members FOR UPDATE TO authenticated
  USING (auth.uid() = owner_id)
  WITH CHECK (auth.uid() = owner_id);

CREATE POLICY "Owners can remove team members"
  ON team_members FOR DELETE TO authenticated
  USING (auth.uid() = owner_id);

-- ─── content_queues ──────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS content_queues (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  account_id uuid NOT NULL REFERENCES connected_accounts(id) ON DELETE CASCADE,
  name text NOT NULL,
  schedule_times jsonb DEFAULT '[]',
  is_active boolean DEFAULT true,
  timezone text DEFAULT 'UTC',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE content_queues ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own queues"
  ON content_queues FOR SELECT TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own queues"
  ON content_queues FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own queues"
  ON content_queues FOR UPDATE TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete own queues"
  ON content_queues FOR DELETE TO authenticated
  USING (auth.uid() = user_id);

-- ─── indexes ─────────────────────────────────────────────────────────────────
CREATE INDEX IF NOT EXISTS idx_posts_user_id ON posts(user_id);
CREATE INDEX IF NOT EXISTS idx_posts_status ON posts(status);
CREATE INDEX IF NOT EXISTS idx_posts_scheduled_at ON posts(scheduled_at);
CREATE INDEX IF NOT EXISTS idx_posts_platform ON posts(platform);
CREATE INDEX IF NOT EXISTS idx_connected_accounts_user_id ON connected_accounts(user_id);
CREATE INDEX IF NOT EXISTS idx_media_library_user_id ON media_library(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_user_id ON notifications(user_id);
CREATE INDEX IF NOT EXISTS idx_notifications_is_read ON notifications(is_read);
CREATE INDEX IF NOT EXISTS idx_post_analytics_post_id ON post_analytics(post_id);
