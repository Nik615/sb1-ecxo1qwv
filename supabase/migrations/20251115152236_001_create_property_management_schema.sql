/*
  # Property Management Database Schema

  1. New Tables
    - `properties` - Stores all 9 apartment listings
    - `contact_requests` - Stores form submissions from interested guests
    - `services` - Available services offered by property manager
    - `faqs` - Frequently asked questions and answers

  2. Details
    - Properties table includes full apartment info: name, type, description, amenities, details
    - Contact requests track inquiries for lead management
    - Services are reusable items available across properties
    - FAQs provide common information to guests

  3. Security
    - All tables have RLS enabled but allow public read access where appropriate
    - Contact requests are public insert (for guest submissions)
    - Policies prevent unauthorized modification of content
*/

CREATE TABLE IF NOT EXISTS properties (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text NOT NULL UNIQUE,
  type text NOT NULL CHECK (type IN ('stanza', 'casa_vacanza', 'affitto_lungo_termine')),
  description text NOT NULL,
  max_guests integer NOT NULL DEFAULT 1,
  zone text NOT NULL,
  surface_area integer,
  bedrooms integer NOT NULL,
  beds_detail text NOT NULL,
  bathrooms integer NOT NULL,
  floor integer,
  elevator boolean DEFAULT false,
  amenities text[] DEFAULT ARRAY[]::text[],
  included_services text[] DEFAULT ARRAY[]::text[],
  image_urls text[] DEFAULT ARRAY[]::text[],
  minimum_stay text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS contact_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id uuid REFERENCES properties(id) ON DELETE SET NULL,
  full_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  num_guests integer,
  check_in_date text,
  check_out_date text,
  stay_type text,
  message text NOT NULL,
  request_type text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  description text NOT NULL,
  icon_name text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS faqs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question text NOT NULL,
  answer text NOT NULL,
  order_index integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_requests ENABLE ROW LEVEL SECURITY;
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE faqs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Properties are publicly readable"
  ON properties FOR SELECT
  TO public
  USING (true);

CREATE POLICY "Contact requests can be inserted by anyone"
  ON contact_requests FOR INSERT
  TO public
  WITH CHECK (true);

CREATE POLICY "Contact requests are not readable by public"
  ON contact_requests FOR SELECT
  TO public
  USING (false);

CREATE POLICY "Services are publicly readable"
  ON services FOR SELECT
  TO public
  USING (true);

CREATE POLICY "FAQs are publicly readable"
  ON faqs FOR SELECT
  TO public
  USING (true);

CREATE INDEX idx_properties_type ON properties(type);
CREATE INDEX idx_properties_slug ON properties(slug);
CREATE INDEX idx_contact_requests_property ON contact_requests(property_id);
CREATE INDEX idx_contact_requests_created ON contact_requests(created_at);
CREATE INDEX idx_faqs_order ON faqs(order_index);
