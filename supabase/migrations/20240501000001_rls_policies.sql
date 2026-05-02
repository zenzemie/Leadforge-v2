-- LeadForge AI - Row Level Security (RLS) Policies
-- Migration ID: 20240501000001_rls_policies
-- Security Engineer: Implements RLS for data isolation
-- Date: May 1, 2025

-- ==============================================================================
-- ENABLE ROW LEVEL SECURITY ON ALL TABLES
-- ==============================================================================

ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE campaigns ENABLE ROW LEVEL SECURITY;
ALTER TABLE funnels ENABLE ROW LEVEL SECURITY;
ALTER TABLE conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE notifications ENABLE ROW LEVEL SECURITY;

-- ==============================================================================
-- USERS TABLE POLICIES
-- ==============================================================================

-- Users can only view their own profile
CREATE POLICY "users_select_own"
  ON users FOR SELECT
  USING (auth.uid() = id);

-- Users can only update their own profile
CREATE POLICY "users_update_own"
  ON users FOR UPDATE
  USING (auth.uid() = id);

-- Users can only insert their own profile (signup)
CREATE POLICY "users_insert_own"
  ON users FOR INSERT
  WITH CHECK (auth.uid() = id);

-- ==============================================================================
-- LEADS TABLE POLICIES
-- ==============================================================================

-- Users can only view leads they own
CREATE POLICY "leads_select_own"
  ON leads FOR SELECT
  USING (auth.uid() = user_id);

-- Users can only insert leads they own
CREATE POLICY "leads_insert_own"
  ON leads FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can only update leads they own
CREATE POLICY "leads_update_own"
  ON leads FOR UPDATE
  USING (auth.uid() = user_id);

-- Users can only delete leads they own
CREATE POLICY "leads_delete_own"
  ON leads FOR DELETE
  USING (auth.uid() = user_id);

-- ==============================================================================
-- CAMPAIGNS TABLE POLICIES
-- ==============================================================================

-- Users can only view campaigns they own
CREATE POLICY "campaigns_select_own"
  ON campaigns FOR SELECT
  USING (auth.uid() = user_id);

-- Users can only insert campaigns they own
CREATE POLICY "campaigns_insert_own"
  ON campaigns FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can only update campaigns they own
CREATE POLICY "campaigns_update_own"
  ON campaigns FOR UPDATE
  USING (auth.uid() = user_id);

-- Users can only delete campaigns they own
CREATE POLICY "campaigns_delete_own"
  ON campaigns FOR DELETE
  USING (auth.uid() = user_id);

-- ==============================================================================
-- FUNNELS TABLE POLICIES
-- ==============================================================================

-- Users can only view funnels they own
CREATE POLICY "funnels_select_own"
  ON funnels FOR SELECT
  USING (auth.uid() = user_id);

-- Users can only insert funnels they own
CREATE POLICY "funnels_insert_own"
  ON funnels FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can only update funnels they own
CREATE POLICY "funnels_update_own"
  ON funnels FOR UPDATE
  USING (auth.uid() = user_id);

-- Users can only delete funnels they own
CREATE POLICY "funnels_delete_own"
  ON funnels FOR DELETE
  USING (auth.uid() = user_id);

-- ==============================================================================
-- CONVERSATIONS TABLE POLICIES
-- ==============================================================================

-- Users can only view conversations they own
CREATE POLICY "conversations_select_own"
  ON conversations FOR SELECT
  USING (auth.uid() = user_id);

-- Users can only insert conversations they own
CREATE POLICY "conversations_insert_own"
  ON conversations FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- Users can only update conversations they own
CREATE POLICY "conversations_update_own"
  ON conversations FOR UPDATE
  USING (auth.uid() = user_id);

-- Users can only delete conversations they own
CREATE POLICY "conversations_delete_own"
  ON conversations FOR DELETE
  USING (auth.uid() = user_id);

-- ==============================================================================
-- NOTIFICATIONS TABLE POLICIES
-- ==============================================================================

-- Users can only view notifications they own
CREATE POLICY "notifications_select_own"
  ON notifications FOR SELECT
  USING (auth.uid() = user_id);

-- Users can only update notifications they own (mark as read)
CREATE POLICY "notifications_update_own"
  ON notifications FOR UPDATE
  USING (auth.uid() = user_id);

-- Users can only delete notifications they own
CREATE POLICY "notifications_delete_own"
  ON notifications FOR DELETE
  USING (auth.uid() = user_id);

-- ==============================================================================
-- AUDIT LOG TABLE (New - for security compliance)
-- ==============================================================================

CREATE TABLE IF NOT EXISTS audit_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL,
  action TEXT NOT NULL,
  resource_type TEXT NOT NULL,
  resource_id TEXT,
  old_values JSONB,
  new_values JSONB,
  ip_address INET,
  user_agent TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Everyone can insert audit logs (service writes, not users)
CREATE POLICY "audit_log_insert_all"
  ON audit_log FOR INSERT
  WITH CHECK (true);

-- Only service role can view audit logs
CREATE POLICY "audit_log_select_service"
  ON audit_log FOR SELECT
  USING (auth.role() = 'service_role');

-- Enable RLS on audit log
ALTER TABLE audit_log ENABLE ROW LEVEL SECURITY;

-- Create index for efficient querying
CREATE INDEX idx_audit_log_user_id ON audit_log(user_id);
CREATE INDEX idx_audit_log_resource ON audit_log(resource_type, resource_id);
CREATE INDEX idx_audit_log_created_at ON audit_log(created_at);

-- ==============================================================================
-- FUNCTION: Helper to check lead ownership
-- ==============================================================================

CREATE OR REPLACE FUNCTION check_lead_ownership(p_lead_id UUID)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_user_id UUID;
BEGIN
  SELECT user_id INTO v_user_id FROM leads WHERE id = p_lead_id;
  RETURN v_user_id = auth.uid();
END;
$$;

-- ==============================================================================
-- FUNCTION: Secure lead access for automation (service role only)
-- ==============================================================================

CREATE OR REPLACE FUNCTION get_lead_for_automation(p_lead_id UUID)
RETURNS TABLE (
  id UUID,
  name TEXT,
  email TEXT,
  phone TEXT,
  company TEXT,
  job_title TEXT,
  industry TEXT,
  user_id UUID
)
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
BEGIN
  -- Only service role can use this function (internal automation)
  IF auth.role() != 'service_role' THEN
    RAISE EXCEPTION 'Access denied: service role required';
  END IF;
  
  RETURN QUERY
  SELECT l.id, l.name, l.email, l.phone, l.company, l.job_title, l.industry, l.user_id
  FROM leads l
  WHERE l.id = p_lead_id;
END;
$$;

-- ==============================================================================
-- GRANT PERMISSIONS
-- ==============================================================================

-- Grant usage on functions to authenticated users
GRANT EXECUTE ON FUNCTION check_lead_ownership TO authenticated;
GRANT EXECUTE ON FUNCTION get_lead_for_automation TO service_role;

-- Ensure anon role can only do what's explicitly allowed
REVOKE ALL ON ALL TABLES FROM anon;
REVOKE ALL ON ALL TABLES FROM authenticated;
REVOKE ALL ON ALL FUNCTIONS FROM anon;
REVOKE ALL ON ALL FUNCTIONS FROM authenticated;

-- Grant specific read access for public-facing operations
GRANT SELECT ON users TO authenticated;
GRANT ALL ON leads TO authenticated;
GRANT ALL ON campaigns TO authenticated;
GRANT ALL ON funnels TO authenticated;
GRANT ALL ON conversations TO authenticated;
GRANT ALL ON notifications TO authenticated;

-- ==============================================================================
-- VERIFICATION QUERIES (Run these to verify RLS is working)
-- ==============================================================================

-- Check that RLS is enabled on all tables
-- SELECT tablename, rowsecurity FROM pg_tables WHERE schemaname = 'public';

-- Check that policies exist
-- SELECT schemaname, tablename, policyname, cmd FROM pg_policies WHERE schemaname = 'public';
