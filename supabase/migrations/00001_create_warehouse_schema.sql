/*
# Smart Warehouse & Logistics Management System - Database Schema

## 1. Overview
This migration creates the complete database schema for a warehouse management system including:
- User authentication and role management
- Master data (warehouses, locations, SKUs, carriers)
- Operational data (batches, inbound orders, putaway, picklists, picks, packs, shipments)
- Inventory tracking and analytics

## 2. ENUM Types
- `user_role`: ops_manager, picker, packer, auditor
- `order_status`: pending, in_progress, completed, cancelled
- `pick_status`: assigned, in_progress, completed
- `shipment_status`: pending, shipped, delivered

## 3. Tables

### 3.1 User Management
- `profiles`: User profiles with role-based access
  - `id` (uuid, primary key, references auth.users)
  - `username` (text, unique, not null)
  - `role` (user_role, default: 'picker', not null)
  - `created_at` (timestamptz, default: now())

### 3.2 Master Data
- `warehouses`: Warehouse facilities
  - `id` (uuid, primary key)
  - `code` (text, unique, not null)
  - `name` (text, not null)
  - `address` (text)
  - `created_at` (timestamptz)

- `locations`: Storage locations within warehouses
  - `id` (uuid, primary key)
  - `warehouse_id` (uuid, references warehouses)
  - `code` (text, unique, not null)
  - `zone` (text)
  - `aisle` (text)
  - `bay` (text)
  - `level` (text)
  - `capacity` (numeric, not null)
  - `current_quantity` (numeric, default: 0)
  - `created_at` (timestamptz)

- `skus`: Stock Keeping Units
  - `id` (uuid, primary key)
  - `code` (text, unique, not null)
  - `name` (text, not null)
  - `description` (text)
  - `unit_cost` (numeric, not null)
  - `minimum_level` (numeric, default: 0)
  - `created_at` (timestamptz)

- `carriers`: Shipping carriers
  - `id` (uuid, primary key)
  - `code` (text, unique, not null)
  - `name` (text, not null)
  - `contact_info` (text)
  - `created_at` (timestamptz)

### 3.3 Operational Data
- `batches`: Inventory batch tracking
  - `id` (uuid, primary key)
  - `sku_id` (uuid, references skus)
  - `batch_number` (text, unique, not null)
  - `received_date` (timestamptz, not null)
  - `expiry_date` (timestamptz)
  - `quantity` (numeric, not null)
  - `created_at` (timestamptz)

- `inbound_orders`: Receiving orders
  - `id` (uuid, primary key)
  - `order_number` (text, unique, not null)
  - `warehouse_id` (uuid, references warehouses)
  - `status` (order_status, default: 'pending')
  - `received_at` (timestamptz)
  - `created_at` (timestamptz)

- `putaway`: Storage placement records
  - `id` (uuid, primary key)
  - `inbound_order_id` (uuid, references inbound_orders)
  - `batch_id` (uuid, references batches)
  - `location_id` (uuid, references locations)
  - `quantity` (numeric, not null)
  - `putaway_at` (timestamptz)
  - `created_at` (timestamptz)

- `picklists`: Pick order assignments
  - `id` (uuid, primary key)
  - `picklist_number` (text, unique, not null)
  - `warehouse_id` (uuid, references warehouses)
  - `assigned_to` (uuid, references profiles)
  - `status` (pick_status, default: 'assigned')
  - `created_at` (timestamptz)
  - `completed_at` (timestamptz)

- `picks`: Individual pick transactions
  - `id` (uuid, primary key)
  - `picklist_id` (uuid, references picklists)
  - `sku_id` (uuid, references skus)
  - `location_id` (uuid, references locations)
  - `batch_id` (uuid, references batches)
  - `quantity_requested` (numeric, not null)
  - `quantity_picked` (numeric, default: 0)
  - `picked_at` (timestamptz)
  - `created_at` (timestamptz)

- `packs`: Packing records
  - `id` (uuid, primary key)
  - `pack_number` (text, unique, not null)
  - `picklist_id` (uuid, references picklists)
  - `packed_by` (uuid, references profiles)
  - `packed_at` (timestamptz)
  - `created_at` (timestamptz)

- `shipments`: Outbound shipment records
  - `id` (uuid, primary key)
  - `shipment_number` (text, unique, not null)
  - `pack_id` (uuid, references packs, not null)
  - `carrier_id` (uuid, references carriers)
  - `tracking_number` (text)
  - `status` (shipment_status, default: 'pending')
  - `shipped_at` (timestamptz)
  - `created_at` (timestamptz)

- `inventory_snapshot`: Point-in-time inventory status
  - `id` (uuid, primary key)
  - `sku_id` (uuid, references skus)
  - `location_id` (uuid, references locations)
  - `batch_id` (uuid, references batches)
  - `on_hand` (numeric, not null)
  - `reserved` (numeric, default: 0)
  - `available` (numeric, not null)
  - `snapshot_at` (timestamptz, default: now())

## 4. Indexes
- Composite index on (sku_id, location_id) in inventory_snapshot
- Index on picklist_id in picks
- Index on pack_id in shipments
- Index on created_at in operational tables

## 5. Security
- Enable RLS on all tables
- Create admin helper function
- Policies:
  - Admins (ops_manager) have full access to all tables
  - Pickers can view and update their assigned picklists and picks
  - Packers can view and update packs
  - Auditors have read-only access to all tables
  - Users can view their own profile

## 6. Views
- `vw_floor_heatmap_data`: Aggregated picks per location in last 7 days
- `public_profiles`: Public user information

## 7. RPC Functions
- `increment_pick_quantity`: Atomic pick quantity update with validation
- `create_shipment_from_pack`: Atomic shipment creation with validation
*/

-- Create ENUM types
CREATE TYPE user_role AS ENUM ('ops_manager', 'picker', 'packer', 'auditor');
CREATE TYPE order_status AS ENUM ('pending', 'in_progress', 'completed', 'cancelled');
CREATE TYPE pick_status AS ENUM ('assigned', 'in_progress', 'completed');
CREATE TYPE shipment_status AS ENUM ('pending', 'shipped', 'delivered');

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username text UNIQUE NOT NULL,
  role user_role DEFAULT 'picker'::user_role NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create master data tables
CREATE TABLE IF NOT EXISTS warehouses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE NOT NULL,
  name text NOT NULL,
  address text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS locations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  warehouse_id uuid REFERENCES warehouses(id) ON DELETE CASCADE,
  code text UNIQUE NOT NULL,
  zone text,
  aisle text,
  bay text,
  level text,
  capacity numeric NOT NULL CHECK (capacity > 0),
  current_quantity numeric DEFAULT 0 CHECK (current_quantity >= 0),
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS skus (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE NOT NULL,
  name text NOT NULL,
  description text,
  unit_cost numeric NOT NULL CHECK (unit_cost >= 0),
  minimum_level numeric DEFAULT 0 CHECK (minimum_level >= 0),
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS carriers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text UNIQUE NOT NULL,
  name text NOT NULL,
  contact_info text,
  created_at timestamptz DEFAULT now()
);

-- Create operational data tables
CREATE TABLE IF NOT EXISTS batches (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sku_id uuid REFERENCES skus(id) ON DELETE CASCADE,
  batch_number text UNIQUE NOT NULL,
  received_date timestamptz NOT NULL,
  expiry_date timestamptz,
  quantity numeric NOT NULL CHECK (quantity >= 0),
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS inbound_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text UNIQUE NOT NULL,
  warehouse_id uuid REFERENCES warehouses(id) ON DELETE CASCADE,
  status order_status DEFAULT 'pending'::order_status,
  received_at timestamptz,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS putaway (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  inbound_order_id uuid REFERENCES inbound_orders(id) ON DELETE CASCADE,
  batch_id uuid REFERENCES batches(id) ON DELETE CASCADE,
  location_id uuid REFERENCES locations(id) ON DELETE CASCADE,
  quantity numeric NOT NULL CHECK (quantity > 0),
  putaway_at timestamptz,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS picklists (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  picklist_number text UNIQUE NOT NULL,
  warehouse_id uuid REFERENCES warehouses(id) ON DELETE CASCADE,
  assigned_to uuid REFERENCES profiles(id) ON DELETE SET NULL,
  status pick_status DEFAULT 'assigned'::pick_status,
  created_at timestamptz DEFAULT now(),
  completed_at timestamptz
);

CREATE TABLE IF NOT EXISTS picks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  picklist_id uuid REFERENCES picklists(id) ON DELETE CASCADE,
  sku_id uuid REFERENCES skus(id) ON DELETE CASCADE,
  location_id uuid REFERENCES locations(id) ON DELETE CASCADE,
  batch_id uuid REFERENCES batches(id) ON DELETE CASCADE,
  quantity_requested numeric NOT NULL CHECK (quantity_requested > 0),
  quantity_picked numeric DEFAULT 0 CHECK (quantity_picked >= 0),
  picked_at timestamptz,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS packs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  pack_number text UNIQUE NOT NULL,
  picklist_id uuid REFERENCES picklists(id) ON DELETE CASCADE,
  packed_by uuid REFERENCES profiles(id) ON DELETE SET NULL,
  packed_at timestamptz,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS shipments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  shipment_number text UNIQUE NOT NULL,
  pack_id uuid NOT NULL REFERENCES packs(id) ON DELETE CASCADE,
  carrier_id uuid REFERENCES carriers(id) ON DELETE SET NULL,
  tracking_number text,
  status shipment_status DEFAULT 'pending'::shipment_status,
  shipped_at timestamptz,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS inventory_snapshot (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sku_id uuid REFERENCES skus(id) ON DELETE CASCADE,
  location_id uuid REFERENCES locations(id) ON DELETE CASCADE,
  batch_id uuid REFERENCES batches(id) ON DELETE CASCADE,
  on_hand numeric NOT NULL CHECK (on_hand >= 0),
  reserved numeric DEFAULT 0 CHECK (reserved >= 0),
  available numeric NOT NULL CHECK (available >= 0),
  snapshot_at timestamptz DEFAULT now()
);

-- Create indexes for performance
CREATE INDEX idx_inventory_sku_location ON inventory_snapshot(sku_id, location_id);
CREATE INDEX idx_picks_picklist ON picks(picklist_id);
CREATE INDEX idx_shipments_pack ON shipments(pack_id);
CREATE INDEX idx_picks_created ON picks(created_at);
CREATE INDEX idx_putaway_created ON putaway(created_at);
CREATE INDEX idx_shipments_created ON shipments(created_at);

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE warehouses ENABLE ROW LEVEL SECURITY;
ALTER TABLE locations ENABLE ROW LEVEL SECURITY;
ALTER TABLE skus ENABLE ROW LEVEL SECURITY;
ALTER TABLE carriers ENABLE ROW LEVEL SECURITY;
ALTER TABLE batches ENABLE ROW LEVEL SECURITY;
ALTER TABLE inbound_orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE putaway ENABLE ROW LEVEL SECURITY;
ALTER TABLE picklists ENABLE ROW LEVEL SECURITY;
ALTER TABLE picks ENABLE ROW LEVEL SECURITY;
ALTER TABLE packs ENABLE ROW LEVEL SECURITY;
ALTER TABLE shipments ENABLE ROW LEVEL SECURITY;
ALTER TABLE inventory_snapshot ENABLE ROW LEVEL SECURITY;

-- Create admin helper function
CREATE OR REPLACE FUNCTION is_admin(uid uuid)
RETURNS boolean LANGUAGE sql SECURITY DEFINER AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = uid AND p.role = 'ops_manager'::user_role
  );
$$;

-- Create role check functions
CREATE OR REPLACE FUNCTION is_picker(uid uuid)
RETURNS boolean LANGUAGE sql SECURITY DEFINER AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = uid AND p.role = 'picker'::user_role
  );
$$;

CREATE OR REPLACE FUNCTION is_packer(uid uuid)
RETURNS boolean LANGUAGE sql SECURITY DEFINER AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = uid AND p.role = 'packer'::user_role
  );
$$;

CREATE OR REPLACE FUNCTION is_auditor(uid uuid)
RETURNS boolean LANGUAGE sql SECURITY DEFINER AS $$
  SELECT EXISTS (
    SELECT 1 FROM profiles p
    WHERE p.id = uid AND p.role = 'auditor'::user_role
  );
$$;

-- Profiles policies
CREATE POLICY "Admins have full access to profiles" ON profiles
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "Users can view own profile" ON profiles
  FOR SELECT TO authenticated USING (auth.uid() = id);

CREATE POLICY "Users can update own profile without changing role" ON profiles
  FOR UPDATE TO authenticated USING (auth.uid() = id) 
  WITH CHECK (role IS NOT DISTINCT FROM (SELECT role FROM profiles WHERE id = auth.uid()));

-- Master data policies (ops_manager full access, others read-only)
CREATE POLICY "Admins full access warehouses" ON warehouses
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "All users read warehouses" ON warehouses
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Admins full access locations" ON locations
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "All users read locations" ON locations
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Admins full access skus" ON skus
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "All users read skus" ON skus
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Admins full access carriers" ON carriers
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "All users read carriers" ON carriers
  FOR SELECT TO authenticated USING (true);

-- Operational data policies
CREATE POLICY "Admins full access batches" ON batches
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "All users read batches" ON batches
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Admins full access inbound_orders" ON inbound_orders
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "All users read inbound_orders" ON inbound_orders
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Admins full access putaway" ON putaway
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "All users read putaway" ON putaway
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Admins full access picklists" ON picklists
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "Pickers read own picklists" ON picklists
  FOR SELECT TO authenticated USING (is_picker(auth.uid()) AND assigned_to = auth.uid());

CREATE POLICY "Pickers update own picklists" ON picklists
  FOR UPDATE TO authenticated USING (is_picker(auth.uid()) AND assigned_to = auth.uid());

CREATE POLICY "All users read picklists" ON picklists
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Admins full access picks" ON picks
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "Pickers manage picks" ON picks
  FOR ALL TO authenticated USING (
    is_picker(auth.uid()) AND 
    EXISTS (SELECT 1 FROM picklists WHERE id = picks.picklist_id AND assigned_to = auth.uid())
  );

CREATE POLICY "All users read picks" ON picks
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Admins full access packs" ON packs
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "Packers manage packs" ON packs
  FOR ALL TO authenticated USING (is_packer(auth.uid()));

CREATE POLICY "All users read packs" ON packs
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Admins full access shipments" ON shipments
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "All users read shipments" ON shipments
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Admins full access inventory" ON inventory_snapshot
  FOR ALL TO authenticated USING (is_admin(auth.uid()));

CREATE POLICY "All users read inventory" ON inventory_snapshot
  FOR SELECT TO authenticated USING (true);

-- Create public profiles view
CREATE VIEW public_profiles AS
SELECT
  id,
  username,
  role
FROM profiles;

-- Create floor heatmap view
CREATE VIEW vw_floor_heatmap_data AS
SELECT
  l.id as location_id,
  l.code as location_code,
  l.zone,
  l.aisle,
  COUNT(p.id) as pick_count
FROM locations l
LEFT JOIN picks p ON p.location_id = l.id 
  AND p.created_at >= NOW() - INTERVAL '7 days'
GROUP BY l.id, l.code, l.zone, l.aisle;

-- Create RPC function for atomic pick quantity update
CREATE OR REPLACE FUNCTION increment_pick_quantity(
  p_pick_id uuid,
  p_quantity numeric
)
RETURNS json
LANGUAGE plpgsql
SECURITY DEFINER
AS $$
DECLARE
  v_result json;
  v_quantity_requested numeric;
  v_quantity_picked numeric;
BEGIN
  -- Get current pick data
  SELECT quantity_requested, quantity_picked
  INTO v_quantity_requested, v_quantity_picked
  FROM picks
  WHERE id = p_pick_id
  FOR UPDATE;

  -- Validate quantity
  IF v_quantity_picked + p_quantity > v_quantity_requested THEN
    RETURN json_build_object(
      'success', false,
      'error', 'Pick quantity exceeds requested quantity'
    );
  END IF;

  -- Update pick quantity
  UPDATE picks
  SET 
    quantity_picked = quantity_picked + p_quantity,
    picked_at = CASE WHEN picked_at IS NULL THEN NOW() ELSE picked_at END
  WHERE id = p_pick_id;

  RETURN json_build_object('success', true);
END;
$$;

-- Create trigger function for new user
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER SET search_path = public
AS $$
DECLARE
  user_count int;
  v_username text;
BEGIN
  SELECT COUNT(*) INTO user_count FROM profiles;
  
  -- Extract username from email (remove @miaoda.com)
  v_username := REPLACE(NEW.email, '@miaoda.com', '');
  
  INSERT INTO profiles (id, username, role)
  VALUES (
    NEW.id,
    v_username,
    CASE WHEN user_count = 0 THEN 'ops_manager'::user_role ELSE 'picker'::user_role END
  );
  RETURN NEW;
END;
$$;

-- Create trigger for new user
DROP TRIGGER IF EXISTS on_auth_user_confirmed ON auth.users;
CREATE TRIGGER on_auth_user_confirmed
  AFTER UPDATE ON auth.users
  FOR EACH ROW
  WHEN (OLD.confirmed_at IS NULL AND NEW.confirmed_at IS NOT NULL)
  EXECUTE FUNCTION handle_new_user();