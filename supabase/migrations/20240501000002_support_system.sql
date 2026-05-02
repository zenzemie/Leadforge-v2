-- LeadForge AI - Support System Migration
-- Migration ID: 20240501000002_support_system
-- Support Engineer: Implements Knowledge Base and Ticket System
-- Date: May 1, 2025

-- ==============================================================================
-- KNOWLEDGE BASE TABLES
-- ==============================================================================

CREATE TABLE IF NOT EXISTS kb_categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS kb_articles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id UUID REFERENCES kb_categories(id) ON DELETE SET NULL,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  content TEXT NOT NULL, -- Markdown content
  excerpt TEXT,
  is_published BOOLEAN DEFAULT FALSE,
  is_elite_only BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- SUPPORT TICKET TABLES
-- ==============================================================================

-- Create types if they don't exist (using DO block for safety)
DO $$ BEGIN
    CREATE TYPE ticket_status AS ENUM ('open', 'in_progress', 'resolved', 'closed');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

DO $$ BEGIN
    CREATE TYPE ticket_priority AS ENUM ('low', 'medium', 'high', 'urgent');
EXCEPTION
    WHEN duplicate_object THEN null;
END $$;

CREATE TABLE IF NOT EXISTS support_tickets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  subject TEXT NOT NULL,
  status ticket_status DEFAULT 'open',
  priority ticket_priority DEFAULT 'medium',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS support_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ticket_id UUID NOT NULL REFERENCES support_tickets(id) ON DELETE CASCADE,
  sender_id UUID REFERENCES users(id) ON DELETE SET NULL, -- NULL if sent by AI/System
  sender_type TEXT CHECK (sender_type IN ('user', 'agent', 'ai')),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- MONITORING TABLES
-- ==============================================================================

CREATE TABLE IF NOT EXISTS service_health (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  service_name TEXT NOT NULL,
  status TEXT NOT NULL, -- 'up', 'down', 'degraded'
  latency_ms INTEGER,
  last_checked TIMESTAMPTZ DEFAULT NOW()
);

-- ==============================================================================
-- RLS POLICIES
-- ==============================================================================

-- Enable RLS
ALTER TABLE kb_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE kb_articles ENABLE ROW LEVEL SECURITY;
ALTER TABLE support_tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE support_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE service_health ENABLE ROW LEVEL SECURITY;

-- KB Categories: Publicly readable
CREATE POLICY "kb_categories_select_all" ON kb_categories
  FOR SELECT USING (true);

-- KB Articles: Publicly readable if published, but restrict elite_only
CREATE POLICY "kb_articles_select_published" ON kb_articles
  FOR SELECT USING (
    is_published = true 
    AND (
      NOT is_elite_only 
      OR (auth.role() = 'authenticated' AND EXISTS (
        SELECT 1 FROM users WHERE id = auth.uid() AND plan IN ('elite', 'enterprise')
      ))
    )
  );

-- Support Tickets: Users can only see their own tickets
CREATE POLICY "support_tickets_select_own" ON support_tickets
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "support_tickets_insert_own" ON support_tickets
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "support_tickets_update_own" ON support_tickets
  FOR UPDATE USING (auth.uid() = user_id);

-- Support Messages: Users can see messages for their own tickets
CREATE POLICY "support_messages_select_own" ON support_messages
  FOR SELECT USING (EXISTS (
    SELECT 1 FROM support_tickets WHERE id = ticket_id AND user_id = auth.uid()
  ));

CREATE POLICY "support_messages_insert_own" ON support_messages
  FOR INSERT WITH CHECK (EXISTS (
    SELECT 1 FROM support_tickets WHERE id = ticket_id AND user_id = auth.uid()
  ));

-- Service Health: Visible to Elite users and Admins
CREATE POLICY "service_health_select_elite" ON service_health
  FOR SELECT USING (
    auth.role() = 'authenticated' AND EXISTS (
      SELECT 1 FROM users WHERE id = auth.uid() AND plan IN ('elite', 'enterprise')
    )
  );

-- ==============================================================================
-- FUNCTIONS & TRIGGERS
-- ==============================================================================

-- Update updated_at on ticket change
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_support_tickets_updated_at
    BEFORE UPDATE ON support_tickets
    FOR EACH ROW
    EXECUTE PROCEDURE update_updated_at_column();

CREATE TRIGGER update_kb_articles_updated_at
    BEFORE UPDATE ON kb_articles
    FOR EACH ROW
    EXECUTE PROCEDURE update_updated_at_column();
