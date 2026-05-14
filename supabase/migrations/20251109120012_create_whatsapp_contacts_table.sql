/*
  # Create WhatsApp Contacts Table

  1. New Tables
    - `contatos_whatsapp`
      - `id` (uuid, primary key) - Unique identifier for each contact
      - `nome` (text) - Full name of the contact
      - `whatsapp` (text) - WhatsApp phone number
      - `email` (text) - Email address
      - `sessao_id` (text) - Session ID for analytics tracking
      - `created_at` (timestamptz) - Timestamp when contact was created
  
  2. Security
    - Enable RLS on `contatos_whatsapp` table
    - Add policy for anonymous users to insert their own data
    - No read/update/delete policies as contacts should only be created, not accessed by public
  
  3. Important Notes
    - This table stores contact information from users who want to chat via WhatsApp
    - Data is used to track leads and send pre-filled messages to WhatsApp
    - All data follows LGPD compliance requirements
*/

CREATE TABLE IF NOT EXISTS contatos_whatsapp (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  whatsapp text NOT NULL,
  email text NOT NULL,
  sessao_id text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contatos_whatsapp ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert WhatsApp contacts"
  ON contatos_whatsapp
  FOR INSERT
  TO anon
  WITH CHECK (true);
