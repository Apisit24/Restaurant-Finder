-- Database Schema for Full-Stack Restaurant Finder
-- DB Engine: PostgreSQL

-- Table: search_caches
-- Stores cached results from external API calls to reduce redundant requests.
CREATE TABLE IF NOT EXISTS search_caches (
    id SERIAL PRIMARY KEY,
    keyword VARCHAR(255) NOT NULL UNIQUE,
    response_data JSONB NOT NULL,
    created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
);

-- Column Comments
COMMENT ON TABLE search_caches IS 'Table for caching restaurant search results based on keywords';
COMMENT ON COLUMN search_caches.id IS 'Primary key, auto-incrementing serial ID';
COMMENT ON COLUMN search_caches.keyword IS 'The search term used (e.g., "Bang Sue"), must be unique';
COMMENT ON COLUMN search_caches.response_data IS 'JSONB payload of restaurant data returned from the external API';
COMMENT ON COLUMN search_caches.created_at IS 'Timestamp when the cache entry was first created';
COMMENT ON COLUMN search_caches.updated_at IS 'Timestamp when the cache entry was last updated';

-- Trigger for auto-updating updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_search_caches_updated_at
BEFORE UPDATE ON search_caches
FOR EACH ROW
EXECUTE FUNCTION update_updated_at_column();
