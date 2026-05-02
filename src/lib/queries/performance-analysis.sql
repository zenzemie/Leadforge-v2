-- Lead Quality vs. Conversion Rate
-- Purpose: Identify which industries and score ranges produce the most revenue.

WITH lead_stats AS (
    SELECT 
        industry,
        CASE 
            WHEN score >= 90 THEN '90-100 (Elite)'
            WHEN score >= 70 THEN '70-89 (High)'
            WHEN score >= 50 THEN '50-69 (Medium)'
            ELSE '0-49 (Low)'
        END as score_tier,
        COUNT(id) as total_leads
    FROM leads
    GROUP BY 1, 2
),
conversion_stats AS (
    SELECT 
        l.industry,
        CASE 
            WHEN l.score >= 90 THEN '90-100 (Elite)'
            WHEN l.score >= 70 THEN '70-89 (High)'
            WHEN l.score >= 50 THEN '50-69 (Medium)'
            ELSE '0-49 (Low)'
        END as score_tier,
        COUNT(s.id) as conversions,
        SUM(s.amount) as revenue
    FROM leads l
    JOIN subscriptions s ON l.id = s.lead_id
    WHERE s.status = 'active'
    GROUP BY 1, 2
)
SELECT 
    ls.industry,
    ls.score_tier,
    ls.total_leads,
    COALESCE(cs.conversions, 0) as conversions,
    COALESCE(cs.revenue, 0) as revenue,
    ROUND(CAST(COALESCE(cs.conversions, 0) AS FLOAT) / ls.total_leads * 100, 2) as conv_rate_pct
FROM lead_stats ls
LEFT JOIN conversion_stats cs ON ls.industry = cs.industry AND ls.score_tier = cs.score_tier
ORDER BY ls.industry, ls.score_tier DESC;
