/*
  # Create Projects Table

  1. New Tables
    - `projects`
      - `id` (uuid, primary key)
      - `title` (text, project name)
      - `description` (text, detailed description)
      - `status` (text, 'completed' or 'in_progress')
      - `category` (text, project category)
      - `image_url` (text, project image placeholder)
      - `technologies` (text[], technologies used)
      - `completion_percentage` (integer, for in-progress projects)
      - `start_date` (date)
      - `end_date` (date, nullable)
      - `created_at` (timestamp)

  2. Security
    - Enable RLS on `projects` table
    - Add policy for public read access (projects are public information)
*/

CREATE TABLE IF NOT EXISTS projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  status text NOT NULL CHECK (status IN ('completed', 'in_progress')),
  category text NOT NULL,
  image_url text,
  technologies text[] DEFAULT '{}',
  completion_percentage integer DEFAULT 0,
  start_date date NOT NULL,
  end_date date,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE projects ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Projects are publicly readable"
  ON projects
  FOR SELECT
  TO public
  USING (true);

INSERT INTO projects (title, description, status, category, technologies, completion_percentage, start_date, end_date) VALUES
(
  'Under-Barrel Drone Jammer',
  'Innovative tactical counter-UAS solution designed for rapid deployment. Compact, rugged system featuring multi-band RF jamming technology with intelligent signal processing for neutralizing hostile drones within operational range.',
  'in_progress',
  'Defense Technology',
  ARRAY['RF Engineering', 'Embedded Systems', 'Signal Processing', 'Military Electronics'],
  75,
  '2024-06-01',
  NULL
),
(
  'Advanced Surveillance Network',
  'Comprehensive surveillance system deployed for homeland security applications. Integrated monitoring with real-time threat detection and automated alert systems.',
  'completed',
  'Surveillance Systems',
  ARRAY['Computer Vision', 'IoT', 'AI/ML', 'Network Security'],
  100,
  '2023-01-15',
  '2024-03-20'
),
(
  'RF Communication Control System',
  'Secure military-grade communication platform with encrypted data transmission and distributed control architecture for critical infrastructure.',
  'completed',
  'Communication Systems',
  ARRAY['RF Design', 'Encryption', 'Real-time Systems', 'Military Standards'],
  100,
  '2023-03-01',
  '2024-02-15'
),
(
  'Aerospace Navigation Electronics',
  'Advanced avionics system for precision guidance and navigation in aerospace applications with redundant safety systems.',
  'in_progress',
  'Aerospace Solutions',
  ARRAY['Avionics', 'Navigation Systems', 'FPGA', 'Aerospace Standards'],
  60,
  '2024-04-01',
  NULL
),
(
  'Automated Defense Perimeter',
  'Intelligent perimeter security system with autonomous threat detection and response coordination for high-security installations.',
  'completed',
  'Security Technology',
  ARRAY['Automation', 'Sensor Networks', 'AI Integration'],
  100,
  '2022-11-01',
  '2023-12-10'
),
(
  'Tactical Radar System',
  'Next-generation tactical radar with enhanced target detection and tracking capabilities for military operations.',
  'in_progress',
  'Radar & Sensing',
  ARRAY['Radar Engineering', 'Signal Processing', 'Target Tracking', 'Military Electronics'],
  70,
  '2024-02-01',
  NULL
);
