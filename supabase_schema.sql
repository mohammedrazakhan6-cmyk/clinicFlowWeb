-- Supabase Database Schema for ClinicFlow

-- 1. Tables Creation

-- Users Table (Supports both Auth Admins and Walk-In Patients)
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    auth_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE,
    role TEXT NOT NULL DEFAULT 'patient' CHECK (role IN ('admin', 'patient')),
    name TEXT NOT NULL,
    age INTEGER,
    phone TEXT,
    gender TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Ensure columns exist and legacy constraints are removed
ALTER TABLE users ADD COLUMN IF NOT EXISTS auth_id UUID UNIQUE REFERENCES auth.users(id) ON DELETE CASCADE;
ALTER TABLE users DROP CONSTRAINT IF EXISTS "users_id_fkey";
ALTER TABLE users ALTER COLUMN id SET DEFAULT gen_random_uuid();
ALTER TABLE users ADD COLUMN IF NOT EXISTS phone TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS gender TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS age INTEGER;

-- Data Migration: For existing auth users, sync auth_id if it's currently null
UPDATE users SET auth_id = id WHERE auth_id IS NULL AND id IN (SELECT id FROM auth.users);

-- Appointments Table
CREATE TABLE IF NOT EXISTS appointments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    patient_id UUID REFERENCES users(id) ON DELETE CASCADE,
    date DATE NOT NULL DEFAULT CURRENT_DATE,
    time TIME NOT NULL,
    status TEXT NOT NULL DEFAULT 'waiting' CHECK (status IN ('waiting', 'in_consultation', 'completed', 'cancelled', 'priority')),
    token INTEGER NOT NULL, -- Internal number
    token_number TEXT, -- Formatted string for PRD (e.g. "T-01")
    queue_order INTEGER NOT NULL DEFAULT 0,
    notes TEXT, -- Added for PRD
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Ensure columns exist if table was already created
ALTER TABLE appointments ADD COLUMN IF NOT EXISTS token_number TEXT;
ALTER TABLE appointments ADD COLUMN IF NOT EXISTS queue_order INTEGER NOT NULL DEFAULT 0;
ALTER TABLE appointments ADD COLUMN IF NOT EXISTS notes TEXT;

-- Doctor Settings Table
CREATE TABLE IF NOT EXISTS doctor_settings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    start_time TIME NOT NULL DEFAULT '09:00',
    end_time TIME NOT NULL DEFAULT '17:00',
    slot_duration INTEGER NOT NULL DEFAULT 15, -- minutes
    max_patients INTEGER NOT NULL DEFAULT 50,
    is_available BOOLEAN NOT NULL DEFAULT TRUE,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Initial Data

-- Insert default doctor settings
INSERT INTO doctor_settings (start_time, end_time, slot_duration, max_patients, is_available)
VALUES ('09:00', '17:00', 15, 50, TRUE)
ON CONFLICT DO NOTHING;

-- 3. Row Level Security (RLS)

-- Enable RLS on all tables
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE doctor_settings ENABLE ROW LEVEL SECURITY;

-- 4. Policies

-- USERS Table Policies
-- Function to get role without recursion
CREATE OR REPLACE FUNCTION get_my_role()
RETURNS TEXT AS $$
  SELECT role FROM public.users WHERE auth_id = auth.uid();
$$ LANGUAGE sql SECURITY DEFINER;

-- Allow admins to read all users
DROP POLICY IF EXISTS "Admins can read all users" ON users;
CREATE POLICY "Admins can read all users" ON users
FOR SELECT TO authenticated
USING (get_my_role() = 'admin');

-- Allow admins to insert users
DROP POLICY IF EXISTS "Admins can insert users" ON users;
CREATE POLICY "Admins can insert users" ON users
FOR INSERT TO authenticated
WITH CHECK (get_my_role() = 'admin');

-- Allow individuals to read their own profile
DROP POLICY IF EXISTS "Users can read own profile" ON users;
CREATE POLICY "Users can read own profile" ON users
FOR SELECT TO authenticated
USING (auth.uid() = id);

-- APPOINTMENTS Table Policies
-- Allow admins to manage all appointments
DROP POLICY IF EXISTS "Admins can manage all appointments" ON appointments;
CREATE POLICY "Admins can manage all appointments" ON appointments
FOR ALL TO authenticated
USING (get_my_role() = 'admin');

-- DOCTOR_SETTINGS Table Policies
-- Allow admins to manage settings
DROP POLICY IF EXISTS "Admins can manage doctor settings" ON doctor_settings;
CREATE POLICY "Admins can manage doctor settings" ON doctor_settings
FOR ALL TO authenticated
USING (get_my_role() = 'admin');

-- Allow authenticated users to view settings
DROP POLICY IF EXISTS "Anyone can view doctor settings" ON doctor_settings;
CREATE POLICY "Anyone can view doctor settings" ON doctor_settings
FOR SELECT TO authenticated
USING (TRUE);

-- 5. Realtime Setup
-- Enable Realtime for appointments (Idempotent)
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_publication_tables 
    WHERE pubname = 'supabase_realtime' 
    AND schemaname = 'public' 
    AND tablename = 'appointments'
  ) THEN
    ALTER PUBLICATION supabase_realtime ADD TABLE appointments;
  END IF;
END $$;

-- RPC for Queue Reordering
CREATE OR REPLACE FUNCTION swap_queue_order(row1_id UUID, row2_id UUID)
RETURNS void AS $$
DECLARE
    order1 INTEGER;
    order2 INTEGER;
BEGIN
    SELECT queue_order INTO order1 FROM appointments WHERE id = row1_id;
    SELECT queue_order INTO order2 FROM appointments WHERE id = row2_id;
    
    UPDATE appointments SET queue_order = order2 WHERE id = row1_id;
    UPDATE appointments SET queue_order = order1 WHERE id = row2_id;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for Doctor Settings updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_doctor_settings_updated_at ON doctor_settings;
CREATE TRIGGER update_doctor_settings_updated_at
BEFORE UPDATE ON doctor_settings
FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- 6. Auth Trigger (Auto-create public.users entry)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (auth_id, name, role, created_at)
  VALUES (
    NEW.id,
    COALESCE(NEW.raw_user_meta_data->>'name', 'New Admin'),
    COALESCE(NEW.raw_user_meta_data->>'role', 'admin'), -- Default to admin for demo purposes
    NOW()
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
