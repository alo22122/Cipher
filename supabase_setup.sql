-- ============================================================
-- CIPHER KLASSEN-CHAT: KOMPLETTES SUPABASE SCHEMA & RLS SETUP
-- ============================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. TABELLEN ERSTELLEN
-- ------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  real_name TEXT NOT NULL,
  anon_name TEXT NOT NULL,
  avatar_color TEXT NOT NULL DEFAULT '#5865F2',
  is_anonymous BOOLEAN NOT NULL DEFAULT TRUE,
  is_admin BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.app_settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  sender_name TEXT NOT NULL,
  sender_color TEXT NOT NULL DEFAULT '#5865F2',
  is_anonymous BOOLEAN NOT NULL DEFAULT TRUE,
  content TEXT NOT NULL DEFAULT '',
  media_url TEXT,
  is_icebreaker BOOLEAN NOT NULL DEFAULT FALSE,
  reply_to_id UUID REFERENCES public.messages(id) ON DELETE SET NULL,
  reply_preview_name TEXT,
  reply_preview_text TEXT,
  whisper_to_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE,
  whisper_to_name TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.message_reactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  message_id UUID NOT NULL REFERENCES public.messages(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  emoji TEXT NOT NULL CHECK (emoji IN ('😂', '💀', '❤️', '🔥', '👍')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (message_id, user_id, emoji)
);

CREATE TABLE IF NOT EXISTS public.stickers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  url TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('gif', 'sticker')) DEFAULT 'sticker',
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.icebreakers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question TEXT NOT NULL,
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.rankings (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT DEFAULT '',
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.ranking_votes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ranking_id UUID NOT NULL REFERENCES public.rankings(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  nominee_name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (ranking_id, user_id)
);

CREATE TABLE IF NOT EXISTS public.polls (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question TEXT NOT NULL,
  options JSONB NOT NULL,
  created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
  creator_display_name TEXT NOT NULL DEFAULT 'Anonym',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.poll_votes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  poll_id UUID NOT NULL REFERENCES public.polls(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  option_index INT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (poll_id, user_id)
);

CREATE TABLE IF NOT EXISTS public.confessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.confession_reactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  confession_id UUID NOT NULL REFERENCES public.confessions(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  emoji TEXT NOT NULL CHECK (emoji IN ('❤️', '😢', '😂', '🤯', '🫂')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (confession_id, user_id, emoji)
);

-- 2. HILFSFUNKTIONEN & TRIGGER (SECURITY DEFINER)
-- ------------------------------------------------------------

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(
    (SELECT is_admin FROM public.profiles WHERE id = auth.uid()),
    FALSE
  );
$$;

CREATE OR REPLACE FUNCTION public.is_chat_frozen()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(
    (SELECT value = 'true' FROM public.app_settings WHERE key = 'chat_frozen'),
    FALSE
  );
$$;

CREATE OR REPLACE FUNCTION public.check_class_password(input_pw TEXT)
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.app_settings
    WHERE key = 'class_password' AND value = input_pw
  );
$$;

GRANT EXECUTE ON FUNCTION public.check_class_password(TEXT) TO anon, authenticated;

CREATE OR REPLACE FUNCTION public.get_class_members()
RETURNS TABLE (
  id UUID,
  visible_name TEXT,
  avatar_color TEXT,
  is_anonymous BOOLEAN
)
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    p.id,
    CASE WHEN p.is_anonymous THEN p.anon_name ELSE p.real_name END AS visible_name,
    p.avatar_color,
    p.is_anonymous
  FROM public.profiles p
  ORDER BY visible_name ASC;
$$;

GRANT EXECUTE ON FUNCTION public.get_class_members() TO authenticated;

CREATE OR REPLACE FUNCTION public.admin_get_message_audit()
RETURNS TABLE (
  message_id UUID,
  created_at TIMESTAMPTZ,
  sender_name TEXT,
  is_anonymous BOOLEAN,
  real_name TEXT,
  email TEXT,
  content TEXT,
  media_url TEXT,
  whisper_to_name TEXT
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Zugriff verweigert: Nur für Admins.';
  END IF;

  RETURN QUERY
  SELECT
    m.id,
    m.created_at,
    m.sender_name,
    m.is_anonymous,
    p.real_name,
    p.email,
    m.content,
    m.media_url,
    m.whisper_to_name
  FROM public.messages m
  JOIN public.profiles p ON p.id = m.user_id
  ORDER BY m.created_at DESC
  LIMIT 150;
END;
$$;

GRANT EXECUTE ON FUNCTION public.admin_get_message_audit() TO authenticated;

CREATE OR REPLACE FUNCTION public.admin_get_confession_audit()
RETURNS TABLE (
  confession_id UUID,
  created_at TIMESTAMPTZ,
  real_name TEXT,
  email TEXT,
  content TEXT
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Zugriff verweigert: Nur für Admins.';
  END IF;

  RETURN QUERY
  SELECT
    c.id,
    c.created_at,
    p.real_name,
    p.email,
    c.content
  FROM public.confessions c
  JOIN public.profiles p ON p.id = c.user_id
  ORDER BY c.created_at DESC
  LIMIT 100;
END;
$$;

GRANT EXECUTE ON FUNCTION public.admin_get_confession_audit() TO authenticated;

CREATE OR REPLACE FUNCTION public.admin_clear_chat()
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Zugriff verweigert: Nur für Admins.';
  END IF;
  DELETE FROM public.messages WHERE id IS NOT NULL;
END;
$$;

GRANT EXECUTE ON FUNCTION public.admin_clear_chat() TO authenticated;

CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  adjectives TEXT[] := ARRAY[
    'Schlafender', 'Fliegender', 'Verwirrter', 'Turbo', 'Heimlicher',
    'Tanzender', 'Epischer', 'Knuspriger', 'Müder', 'Wilder',
    'Legendärer', 'Unsichtbarer', 'Lachender', 'Grimmiger', 'Hyper'
  ];
  nouns TEXT[] := ARRAY[
    'Döner', 'Kaktus', 'Toaster', 'Pinguin', 'Kartoffel-King',
    'Lama', 'Biber', 'Brokkoli', 'Ninja', 'Keks',
    'Waschbär', 'Stuhl', 'Geist', 'Panda', 'Krake'
  ];
  colors TEXT[] := ARRAY[
    '#5865F2', '#57F287', '#FEE75C', '#EB459E', '#ED4245',
    '#00B0F4', '#F47B67', '#9B59B6', '#1ABC9C', '#E67E22'
  ];
  rand_name TEXT;
  rand_color TEXT;
  chosen_name TEXT;
BEGIN
  rand_name := adjectives[1 + floor(random() * array_length(adjectives, 1))::INT]
               || ' ' ||
               nouns[1 + floor(random() * array_length(nouns, 1))::INT];
  rand_color := colors[1 + floor(random() * array_length(colors, 1))::INT];
  chosen_name := COALESCE(NULLIF(TRIM(NEW.raw_user_meta_data->>'real_name'), ''), 'Mitschüler');

  INSERT INTO public.profiles (id, email, real_name, anon_name, avatar_color, is_anonymous, is_admin)
  VALUES (
    NEW.id,
    NEW.email,
    chosen_name,
    rand_name,
    rand_color,
    TRUE,
    LOWER(chosen_name) = 'alo22122'
  );
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 3. ROW LEVEL SECURITY (RLS) AKTIVIEREN & POLICIES
-- ------------------------------------------------------------

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.app_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.message_reactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stickers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.icebreakers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rankings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ranking_votes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.polls ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.poll_votes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.confessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.confession_reactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Eigenes Profil oder Admin lesen" ON public.profiles
  FOR SELECT TO authenticated
  USING (id = auth.uid() OR public.is_admin());

CREATE POLICY "Eigenes Profil aktualisieren (ohne is_admin)" ON public.profiles
  FOR UPDATE TO authenticated
  USING (id = auth.uid())
  WITH CHECK (id = auth.uid() AND is_admin = (SELECT p.is_admin FROM public.profiles p WHERE p.id = auth.uid()));

CREATE POLICY "Settings lesen (ohne Passwort)" ON public.app_settings
  FOR SELECT TO authenticated
  USING (key <> 'class_password');

CREATE POLICY "Hausaufgaben-Ticker für alle editierbar" ON public.app_settings
  FOR UPDATE TO authenticated
  USING (key = 'homework_ticker' OR public.is_admin())
  WITH CHECK (key = 'homework_ticker' OR public.is_admin());

CREATE POLICY "Admin darf Settings anlegen" ON public.app_settings
  FOR INSERT TO authenticated
  WITH CHECK (public.is_admin());

CREATE POLICY "Nachrichten lesen (24h & Whisper)" ON public.messages
  FOR SELECT TO authenticated
  USING (
    (created_at >= NOW() - INTERVAL '24 hours' OR public.is_admin())
    AND (
      whisper_to_id IS NULL
      OR whisper_to_id = auth.uid()
      OR user_id = auth.uid()
      OR public.is_admin()
    )
  );

CREATE POLICY "Nachrichten senden (Freeze-Check)" ON public.messages
  FOR INSERT TO authenticated
  WITH CHECK (
    auth.uid() = user_id
    AND (public.is_admin() OR NOT public.is_chat_frozen())
  );

CREATE POLICY "Nachrichten löschen (Admin oder eigene)" ON public.messages
  FOR DELETE TO authenticated
  USING (public.is_admin() OR auth.uid() = user_id);

CREATE POLICY "Reaktionen lesen" ON public.message_reactions
  FOR SELECT TO authenticated USING (TRUE);

CREATE POLICY "Reaktionen hinzufügen" ON public.message_reactions
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Eigene Reaktionen entfernen" ON public.message_reactions
  FOR DELETE TO authenticated USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Sticker lesen" ON public.stickers
  FOR SELECT TO authenticated USING (TRUE);

CREATE POLICY "Nur Admin darf Sticker verwalten" ON public.stickers
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Icebreaker lesen" ON public.icebreakers
  FOR SELECT TO authenticated USING (TRUE);

CREATE POLICY "Jeder darf Icebreaker hinzufügen" ON public.icebreakers
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Admin darf Icebreaker löschen" ON public.icebreakers
  FOR DELETE TO authenticated USING (public.is_admin());

CREATE POLICY "Rankings lesen" ON public.rankings
  FOR SELECT TO authenticated USING (TRUE);

CREATE POLICY "Nur Admin darf Rankings erstellen/bearbeiten" ON public.rankings
  FOR ALL TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Ranking-Stimmen lesen" ON public.ranking_votes
  FOR SELECT TO authenticated USING (TRUE);

CREATE POLICY "Einmalig abstimmen" ON public.ranking_votes
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Umfragen lesen" ON public.polls
  FOR SELECT TO authenticated USING (TRUE);

CREATE POLICY "Jeder darf Umfragen erstellen" ON public.polls
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = created_by);

CREATE POLICY "Admin darf Umfragen löschen" ON public.polls
  FOR DELETE TO authenticated USING (public.is_admin() OR auth.uid() = created_by);

CREATE POLICY "Umfrage-Stimmen lesen" ON public.poll_votes
  FOR SELECT TO authenticated USING (TRUE);

CREATE POLICY "Umfrage abstimmen" ON public.poll_votes
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Beichten lesen" ON public.confessions
  FOR SELECT TO authenticated USING (TRUE);

CREATE POLICY "Beichten schreiben" ON public.confessions
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Admin darf Beichten löschen" ON public.confessions
  FOR DELETE TO authenticated USING (public.is_admin());

CREATE POLICY "Beichten-Reaktionen lesen" ON public.confession_reactions
  FOR SELECT TO authenticated USING (TRUE);

CREATE POLICY "Beichten-Reaktionen hinzufügen" ON public.confession_reactions
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Beichten-Reaktionen entfernen" ON public.confession_reactions
  FOR DELETE TO authenticated USING (auth.uid() = user_id OR public.is_admin());

-- GIF & STICKER VORSCHLÄGE (User beantragt -> Admin genehmigt)
CREATE TABLE IF NOT EXISTS public.sticker_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  url TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('gif', 'sticker')) DEFAULT 'gif',
  requested_by UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  requester_name TEXT NOT NULL DEFAULT 'Anonym',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.sticker_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Eigene Vorschläge oder Admin lesen" ON public.sticker_requests
  FOR SELECT TO authenticated
  USING (requested_by = auth.uid() OR public.is_admin());

CREATE POLICY "Jeder darf GIF/Sticker vorschlagen" ON public.sticker_requests
  FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = requested_by);

CREATE POLICY "Admin darf Vorschläge löschen" ON public.sticker_requests
  FOR DELETE TO authenticated
  USING (public.is_admin() OR auth.uid() = requested_by);

-- 4. STARTDATEN EINFÜGEN
-- ------------------------------------------------------------

INSERT INTO public.app_settings (key, value) VALUES
  ('class_password', 'KLASSE2026'),
  ('homework_ticker', 'Mathe: S. 42 Nr. 3 & 4 | Deutsch: Aufsatz bis Freitag | Englisch: Vokabeln Unit 3'),
  ('chat_frozen', 'false'),
  ('slow_mode_seconds', '0')
ON CONFLICT (key) DO NOTHING;

INSERT INTO public.icebreakers (question) VALUES
  ('Wenn du ein Schulfach für immer abschaffen könntest, welches wäre es?'),
  ('Was war dein peinlichster Moment im Unterricht?'),
  ('Lieber nie wieder Hausaufgaben oder jeden Tag 2 Stunden später Schule?'),
  ('Welcher Lehrer könnte heimlich ein Superheld sein?'),
  ('Was ist dein absolutes Lieblingsessen in der Pause?'),
  ('Wenn unsere Klasse auf einer einsamen Insel strandet: Wer überlebt als Erster nicht?')
ON CONFLICT DO NOTHING;

INSERT INTO public.stickers (title, url, category) VALUES
  ('Alarm!', 'https://media.giphy.com/media/5yP9nav89beODJHSS9/giphy.gif', 'gif'),
  ('Mind Blown', 'https://media.giphy.com/media/xT0xeJpnrWC4XWblEk/giphy.gif', 'gif'),
  ('Cat Vibing', 'https://media.giphy.com/media/GeimqsH0TLDt4tScGw/giphy.gif', 'gif'),
  ('This is Fine', 'https://media.giphy.com/media/QMHoU66sBXqqLqYvGO/giphy.gif', 'gif'),
  ('Applaus', 'https://media.giphy.com/media/nbvFVPiEiJH6JOGIok/giphy.gif', 'gif'),
  ('Feuer', 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/1f525.svg', 'sticker'),
  ('Totenlachen', 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/1f480.svg', 'sticker'),
  ('100 Punkte', 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/1f4af.svg', 'sticker'),
  ('Clown', 'https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/svg/1f921.svg', 'sticker')
ON CONFLICT DO NOTHING;

INSERT INTO public.rankings (title, description, is_active) VALUES
  ('Wer kommt am häufigsten zu spät?', 'Stimme anonym ab – jeder hat 1 Stimme!', TRUE),
  ('Wer schreibt die lustigsten Nachrichten?', 'Wöchentliches Spaß-Voting der Klasse', TRUE)
ON CONFLICT DO NOTHING;

-- 5. SUPABASE REALTIME AKTIVIEREN
-- ------------------------------------------------------------

ALTER PUBLICATION supabase_realtime ADD TABLE
  public.messages,
  public.message_reactions,
  public.app_settings,
  public.stickers,
  public.sticker_requests,
  public.icebreakers,
  public.rankings,
  public.ranking_votes,
  public.polls,
  public.poll_votes,
  public.confessions,
  public.confession_reactions;

-- ============================================================
-- 6. UPDATE: PROFILBILDER, DIRECT MESSAGES (DMs) & BLOG-POSTS
-- ============================================================

ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS avatar_url TEXT;
ALTER TABLE public.messages ADD COLUMN IF NOT EXISTS sender_avatar_url TEXT;

DROP FUNCTION IF EXISTS public.get_class_members();
CREATE OR REPLACE FUNCTION public.get_class_members()
RETURNS TABLE (
  id UUID,
  visible_name TEXT,
  avatar_color TEXT,
  avatar_url TEXT,
  is_anonymous BOOLEAN
)
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    p.id,
    CASE WHEN p.is_anonymous THEN p.anon_name ELSE p.real_name END AS visible_name,
    p.avatar_color,
    p.avatar_url,
    p.is_anonymous
  FROM public.profiles p
  ORDER BY visible_name ASC;
$$;
GRANT EXECUTE ON FUNCTION public.get_class_members() TO authenticated;

-- Direktnachrichten (DMs)
CREATE TABLE IF NOT EXISTS public.direct_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  recipient_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  sender_name TEXT NOT NULL,
  sender_color TEXT NOT NULL DEFAULT '#6366f1',
  sender_avatar_url TEXT,
  content TEXT NOT NULL DEFAULT '',
  media_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE public.direct_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "DMs lesen (Absender, Empfänger oder Admin)" ON public.direct_messages
  FOR SELECT TO authenticated
  USING (sender_id = auth.uid() OR recipient_id = auth.uid() OR public.is_admin());

CREATE POLICY "DMs senden" ON public.direct_messages
  FOR INSERT TO authenticated
  WITH CHECK (sender_id = auth.uid());

CREATE POLICY "Eigene DMs oder Admin löschen" ON public.direct_messages
  FOR DELETE TO authenticated
  USING (sender_id = auth.uid() OR public.is_admin());

-- Blog-Posts
CREATE TABLE IF NOT EXISTS public.posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  author_name TEXT NOT NULL,
  author_color TEXT NOT NULL DEFAULT '#6366f1',
  author_avatar_url TEXT,
  title TEXT NOT NULL,
  content TEXT NOT NULL DEFAULT '',
  image_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.post_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID NOT NULL REFERENCES public.posts(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  author_name TEXT NOT NULL,
  author_color TEXT NOT NULL DEFAULT '#6366f1',
  author_avatar_url TEXT,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.post_reactions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id UUID NOT NULL REFERENCES public.posts(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  emoji TEXT NOT NULL CHECK (emoji IN ('❤️', '🔥', '😂', '💀', '👍')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (post_id, user_id, emoji)
);

ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.post_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.post_reactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Posts lesen" ON public.posts FOR SELECT TO authenticated USING (TRUE);
CREATE POLICY "Posts erstellen" ON public.posts FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Eigene Posts oder Admin löschen" ON public.posts FOR DELETE TO authenticated USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Post-Kommentare lesen" ON public.post_comments FOR SELECT TO authenticated USING (TRUE);
CREATE POLICY "Post-Kommentare erstellen" ON public.post_comments FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Eigene Kommentare oder Admin löschen" ON public.post_comments FOR DELETE TO authenticated USING (auth.uid() = user_id OR public.is_admin());

CREATE POLICY "Post-Reaktionen lesen" ON public.post_reactions FOR SELECT TO authenticated USING (TRUE);
CREATE POLICY "Post-Reaktionen hinzufügen" ON public.post_reactions FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Post-Reaktionen entfernen" ON public.post_reactions FOR DELETE TO authenticated USING (auth.uid() = user_id OR public.is_admin());

ALTER PUBLICATION supabase_realtime ADD TABLE
  public.direct_messages,
  public.posts,
  public.post_comments,
  public.post_reactions;

-- ============================================================
-- 7. UPDATE: SUPER-ADMIN (TIMEOUTS, BANS, DURCHSAGE, PASSWORT)
-- ============================================================

ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS timeout_until TIMESTAMPTZ;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS is_banned BOOLEAN NOT NULL DEFAULT FALSE;

INSERT INTO public.app_settings (key, value) VALUES
  ('admin_announcement', '')
ON CONFLICT (key) DO NOTHING;

-- Prüft, ob der aktuelle Nutzer gebannt oder im Timeout ist
CREATE OR REPLACE FUNCTION public.is_user_muted()
RETURNS BOOLEAN
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT COALESCE(
    (SELECT is_banned OR (timeout_until IS NOT NULL AND timeout_until > NOW())
     FROM public.profiles WHERE id = auth.uid()),
    FALSE
  );
$$;

-- RLS für Nachrichten/DMs/Posts mit Timeout- & Ban-Sperre aktualisieren
DROP POLICY IF EXISTS "Nachrichten senden (Freeze-Check)" ON public.messages;
CREATE POLICY "Nachrichten senden (Freeze & Timeout Check)" ON public.messages
  FOR INSERT TO authenticated
  WITH CHECK (
    auth.uid() = user_id
    AND (public.is_admin() OR (NOT public.is_chat_frozen() AND NOT public.is_user_muted()))
  );

DROP POLICY IF EXISTS "DMs senden" ON public.direct_messages;
CREATE POLICY "DMs senden" ON public.direct_messages
  FOR INSERT TO authenticated
  WITH CHECK (sender_id = auth.uid() AND (public.is_admin() OR NOT public.is_user_muted()));

DROP POLICY IF EXISTS "Posts erstellen" ON public.posts;
CREATE POLICY "Posts erstellen" ON public.posts
  FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id AND (public.is_admin() OR NOT public.is_user_muted()));

DROP POLICY IF EXISTS "Post-Kommentare erstellen" ON public.post_comments;
CREATE POLICY "Post-Kommentare erstellen" ON public.post_comments
  FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id AND (public.is_admin() OR NOT public.is_user_muted()));

DROP POLICY IF EXISTS "Beichten schreiben" ON public.confessions;
CREATE POLICY "Beichten schreiben" ON public.confessions
  FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id AND (public.is_admin() OR NOT public.is_user_muted()));

-- Admin RPC: Alle User anzeigen
CREATE OR REPLACE FUNCTION public.admin_list_users()
RETURNS TABLE (
  id UUID,
  real_name TEXT,
  anon_name TEXT,
  avatar_color TEXT,
  avatar_url TEXT,
  is_admin BOOLEAN,
  is_banned BOOLEAN,
  timeout_until TIMESTAMPTZ,
  created_at TIMESTAMPTZ
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Zugriff verweigert: Nur für Admins.';
  END IF;
  RETURN QUERY
  SELECT p.id, p.real_name, p.anon_name, p.avatar_color, p.avatar_url, p.is_admin, p.is_banned, p.timeout_until, p.created_at
  FROM public.profiles p
  ORDER BY p.is_admin DESC, p.created_at DESC;
END;
$$;
GRANT EXECUTE ON FUNCTION public.admin_list_users() TO authenticated;

-- Admin RPC: Timeout setzen (minutes > 0) oder aufheben (minutes <= 0)
CREATE OR REPLACE FUNCTION public.admin_set_timeout(target_user_id UUID, minutes INT)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Zugriff verweigert: Nur für Admins.';
  END IF;
  IF target_user_id = auth.uid() THEN
    RAISE EXCEPTION 'Du kannst dich selbst nicht in den Timeout setzen.';
  END IF;
  UPDATE public.profiles
  SET timeout_until = CASE WHEN minutes > 0 THEN NOW() + (minutes || ' minutes')::INTERVAL ELSE NULL END
  WHERE id = target_user_id;
END;
$$;
GRANT EXECUTE ON FUNCTION public.admin_set_timeout(UUID, INT) TO authenticated;

-- Admin RPC: User bannen / entbannen
CREATE OR REPLACE FUNCTION public.admin_set_ban(target_user_id UUID, banned BOOLEAN)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Zugriff verweigert: Nur für Admins.';
  END IF;
  IF target_user_id = auth.uid() THEN
    RAISE EXCEPTION 'Du kannst dich selbst nicht bannen.';
  END IF;
  UPDATE public.profiles SET is_banned = banned WHERE id = target_user_id;
END;
$$;
GRANT EXECUTE ON FUNCTION public.admin_set_ban(UUID, BOOLEAN) TO authenticated;

-- Admin RPC: Klassen-Passwort ändern
CREATE OR REPLACE FUNCTION public.admin_set_class_password(new_pw TEXT)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NOT public.is_admin() THEN
    RAISE EXCEPTION 'Zugriff verweigert: Nur für Admins.';
  END IF;
  INSERT INTO public.app_settings (key, value, updated_at)
  VALUES ('class_password', TRIM(new_pw), NOW())
  ON CONFLICT (key) DO UPDATE SET value = TRIM(new_pw), updated_at = NOW();
END;
$$;
GRANT EXECUTE ON FUNCTION public.admin_set_class_password(TEXT) TO authenticated;

-- Realtime für profiles (damit Timeouts & Bans sofort beim User greifen!)
ALTER PUBLICATION supabase_realtime ADD TABLE public.profiles;

-- ============================================================
-- 8. UPDATE: ZITATE-WALL ("OUT OF CONTEXT 09B") & OFFENE RANKINGS
-- ============================================================

-- Jeder (nicht gemutete) Nutzer darf eigene Rankings erstellen!
DROP POLICY IF EXISTS "Nur Admin darf Rankings erstellen/bearbeiten" ON public.rankings;
CREATE POLICY "Jeder darf Rankings erstellen" ON public.rankings
  FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = created_by AND (public.is_admin() OR NOT public.is_user_muted()));

CREATE POLICY "Admin darf Rankings bearbeiten" ON public.rankings
  FOR UPDATE TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

CREATE POLICY "Admin oder Ersteller darf Rankings löschen" ON public.rankings
  FOR DELETE TO authenticated
  USING (public.is_admin() OR auth.uid() = created_by);

-- Zitate-Wall
CREATE TABLE IF NOT EXISTS public.quotes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  quote_text TEXT NOT NULL,
  said_by TEXT NOT NULL,
  context TEXT DEFAULT '',
  submitted_by_name TEXT NOT NULL DEFAULT 'Anonym',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.quote_votes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  quote_id UUID NOT NULL REFERENCES public.quotes(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (quote_id, user_id)
);

ALTER TABLE public.quotes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.quote_votes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Zitate lesen" ON public.quotes FOR SELECT TO authenticated USING (TRUE);
CREATE POLICY "Zitate erstellen" ON public.quotes FOR INSERT TO authenticated
  WITH CHECK (auth.uid() = user_id AND (public.is_admin() OR NOT public.is_user_muted()));
CREATE POLICY "Zitate löschen" ON public.quotes FOR DELETE TO authenticated
  USING (public.is_admin() OR auth.uid() = user_id);

CREATE POLICY "Zitate-Votes lesen" ON public.quote_votes FOR SELECT TO authenticated USING (TRUE);
CREATE POLICY "Zitate voten" ON public.quote_votes FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Zitate-Vote entfernen" ON public.quote_votes FOR DELETE TO authenticated USING (auth.uid() = user_id OR public.is_admin());

ALTER PUBLICATION supabase_realtime ADD TABLE public.quotes, public.quote_votes;
