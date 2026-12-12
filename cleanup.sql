DELETE FROM links WHERE expires_at IS NOT NULL AND expires_at <= CAST(strftime('%s','now') AS INTEGER) * 1000;
DELETE FROM sessions WHERE exp <= CAST(strftime('%s','now') AS INTEGER);
DELETE FROM rate_limits WHERE window_start < (CAST(strftime('%s','now') AS INTEGER) - 86400) * 1000;
DELETE FROM user_sessions WHERE exp <= CAST(strftime('%s','now') AS INTEGER);
DELETE FROM link_owners WHERE link_id NOT IN (SELECT id FROM links);
DELETE FROM link_admins WHERE link_id NOT IN (SELECT id FROM links);
