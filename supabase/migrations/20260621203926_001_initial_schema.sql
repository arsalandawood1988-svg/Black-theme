-- Profiles table (extends auth users)
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  gender TEXT NOT NULL CHECK (gender IN ('male', 'female')),
  date_of_birth DATE NOT NULL,
  phone TEXT,
  photo_url TEXT,
  marital_status TEXT CHECK (marital_status IN ('never_married', 'divorced', 'widowed')),
  education TEXT,
  profession TEXT,
  income_range TEXT,
  height_cm INTEGER,
  weight_kg INTEGER,
  city TEXT,
  country TEXT DEFAULT 'Pakistan',
  nationality TEXT DEFAULT 'Pakistani',
  religion TEXT DEFAULT 'Islam',
  sect TEXT,
  mother_tongue TEXT,
  about_me TEXT,
  partner_preference TEXT,
  family_details TEXT,
  is_verified BOOLEAN DEFAULT FALSE,
  is_premium BOOLEAN DEFAULT FALSE,
  membership_plan TEXT,
  membership_expires TIMESTAMPTZ,
  profile_views INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  is_visible BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Profile photos gallery
CREATE TABLE profile_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  photo_url TEXT NOT NULL,
  is_primary BOOLEAN DEFAULT FALSE,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Favorites/Shortlist
CREATE TABLE favorites (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  favorite_profile_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, favorite_profile_id)
);

-- Interest requests (like a connection request)
CREATE TABLE interest_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  receiver_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  message TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'declined', 'blocked')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(sender_id, receiver_id)
);

-- Messages between matched profiles
CREATE TABLE messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  receiver_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Success stories
CREATE TABLE success_stories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  groom_name TEXT NOT NULL,
  bride_name TEXT NOT NULL,
  groom_photo TEXT,
  bride_photo TEXT,
  couple_photo TEXT,
  story TEXT NOT NULL,
  wedding_date DATE,
  location TEXT,
  is_featured BOOLEAN DEFAULT FALSE,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Contact inquiries
CREATE TABLE contact_inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'read', 'responded', 'closed')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Testimonials
CREATE TABLE testimonials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name TEXT NOT NULL,
  author_photo TEXT,
  location TEXT,
  rating INTEGER DEFAULT 5,
  testimonial TEXT NOT NULL,
  is_featured BOOLEAN DEFAULT FALSE,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE profile_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites ENABLE ROW LEVEL SECURITY;
ALTER TABLE interest_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE success_stories ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

-- RLS Policies for profiles
CREATE POLICY "profiles_select_public" ON profiles FOR SELECT
  TO authenticated USING (is_visible = TRUE AND is_active = TRUE);

CREATE POLICY "profiles_own_full" ON profiles FOR SELECT
  TO authenticated USING (auth.uid() = id);

CREATE POLICY "profiles_insert_own" ON profiles FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = id);

CREATE POLICY "profiles_update_own" ON profiles FOR UPDATE
  TO authenticated USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

-- RLS Policies for favorites
CREATE POLICY "favorites_select_own" ON favorites FOR SELECT
  TO authenticated USING (auth.uid() = user_id);

CREATE POLICY "favorites_insert_own" ON favorites FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "favorites_delete_own" ON favorites FOR DELETE
  TO authenticated USING (auth.uid() = user_id);

-- RLS Policies for interest_requests
CREATE POLICY "interest_requests_select_own" ON interest_requests FOR SELECT
  TO authenticated USING (auth.uid() = sender_id OR auth.uid() = receiver_id);

CREATE POLICY "interest_requests_insert_own" ON interest_requests FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = sender_id);

CREATE POLICY "interest_requests_update_own" ON interest_requests FOR UPDATE
  TO authenticated USING (auth.uid() = receiver_id);

-- RLS Policies for messages
CREATE POLICY "messages_select_own" ON messages FOR SELECT
  TO authenticated USING (auth.uid() = sender_id OR auth.uid() = receiver_id);

CREATE POLICY "messages_insert_own" ON messages FOR INSERT
  TO authenticated WITH CHECK (auth.uid() = sender_id);

CREATE POLICY "messages_update_own" ON messages FOR UPDATE
  TO authenticated USING (auth.uid() = receiver_id);

-- Success stories are public
CREATE POLICY "success_stories_select_all" ON success_stories FOR SELECT
  TO public USING (TRUE);

CREATE POLICY "success_stories_insert_admin" ON success_stories FOR INSERT
  TO authenticated WITH CHECK (TRUE);

CREATE POLICY "success_stories_update_admin" ON success_stories FOR UPDATE
  TO authenticated USING (TRUE);

-- Testimonials are public
CREATE POLICY "testimonials_select_all" ON testimonials FOR SELECT
  TO public USING (TRUE);

CREATE POLICY "testimonials_insert_admin" ON testimonials FOR INSERT
  TO authenticated WITH CHECK (TRUE);

-- Contact inquiries
CREATE POLICY "contact_inquiries_insert_all" ON contact_inquiries FOR INSERT
  TO authenticated WITH CHECK (TRUE);

-- Indexes for performance
CREATE INDEX idx_profiles_gender ON profiles(gender);
CREATE INDEX idx_profiles_city ON profiles(city);
CREATE INDEX idx_profiles_country ON profiles(country);
CREATE INDEX idx_profiles_age ON profiles(date_of_birth);
CREATE INDEX idx_profiles_premium ON profiles(is_premium);
CREATE INDEX idx_favorites_user ON favorites(user_id);
CREATE INDEX idx_interest_requests_receiver ON interest_requests(receiver_id);
CREATE INDEX idx_interest_requests_sender ON interest_requests(sender_id);
CREATE INDEX idx_messages_receiver ON messages(receiver_id);
CREATE INDEX idx_success_stories_featured ON success_stories(is_featured);
