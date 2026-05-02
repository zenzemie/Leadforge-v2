-- Seed Data for Support System

-- Categories
INSERT INTO kb_categories (name, slug, description) VALUES
('Getting Started', 'getting-started', 'Essential guides to get your sales machine running.'),
('Automation Pipes', 'automation', 'Deep dives into lead discovery and outreach automation.'),
('Technical Setup', 'technical', 'API integrations, DNS, and domain configuration.'),
('Sales Strategy', 'strategy', 'Best practices for high-ticket closing and objection handling.');

-- Articles
INSERT INTO kb_articles (category_id, title, slug, content, excerpt, is_published, is_elite_only)
SELECT 
  id, 
  'Connecting your LinkedIn account safely', 
  'linkedin-safety', 
  'To connect your LinkedIn account, navigate to Settings > Integrations. We use a dedicated residential proxy for your account to ensure your automation behavior looks natural. 1. Install the LeadForge Extension. 2. Login to LinkedIn. 3. Click "Sync Session". Do not manually log in from multiple IP addresses while a campaign is active.', 
  'Learn how to safely automate LinkedIn without risking your account.', 
  true, 
  false
FROM kb_categories WHERE slug = 'technical';

INSERT INTO kb_articles (category_id, title, slug, content, excerpt, is_published, is_elite_only)
SELECT 
  id, 
  'Optimizing Apollo.io for high-quality leads', 
  'apollo-optimization', 
  'Apollo.io provides the raw data, but LeadForge AI filters it through our proprietary scoring engine. For best results: 1. Use the "Technology Stack" filter to find businesses using outdated tools. 2. Filter by "Recent Funding" to find businesses with budget. 3. Set the "Lead Score" threshold to 80+ in your campaign settings.', 
  'Maximize your ROI by targeting the right leads from Apollo.io.', 
  true, 
  false
FROM kb_categories WHERE slug = 'automation';

INSERT INTO kb_articles (category_id, title, slug, content, excerpt, is_published, is_elite_only)
SELECT 
  id, 
  'Enterprise-grade security features for Elite clients', 
  'elite-security', 
  'Elite and Enterprise clients benefit from full data isolation. Your lead data is stored in a dedicated schema with Row Level Security (RLS) enforced at the database level. We also provide full audit logging of all AI actions and human escalations. Access these logs in the "Security" tab of your dashboard.', 
  'Detailed overview of the security measures for our high-value clients.', 
  true, 
  true
FROM kb_categories WHERE slug = 'technical';
