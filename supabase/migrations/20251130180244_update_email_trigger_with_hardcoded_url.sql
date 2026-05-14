/*
  # Update WhatsApp Contact Email Trigger

  1. Changes
    - Update trigger function to use hardcoded Supabase URL instead of settings
    - Simplify the HTTP request to avoid permission issues
    - Use environment variable pattern that works with Supabase

  2. Important Notes
    - This version hardcodes the Supabase URL for reliability
    - Email failures won't block contact insertion
*/

-- Drop and recreate the function with hardcoded URL
CREATE OR REPLACE FUNCTION notify_whatsapp_contact()
RETURNS TRIGGER
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
DECLARE
  request_id bigint;
  payload jsonb;
  supabase_url text := 'https://aajwakevfwomakdxsgfl.supabase.co';
  service_key text;
BEGIN
  -- Get service role key from vault or use anon key as fallback
  service_key := current_setting('app.settings.service_role_key', true);
  IF service_key IS NULL THEN
    service_key := 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFhandha2V2ZndvbWFrZHhzZ2ZsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIzNDk2MTEsImV4cCI6MjA3NzkyNTYxMX0.ctgRFfOC7xSeG6LVpBGUy61X59yE9kxyCeUhG99U_-s';
  END IF;

  -- Build JSON payload with contact data
  payload := jsonb_build_object(
    'nome', NEW.nome,
    'whatsapp', NEW.whatsapp,
    'email', NEW.email,
    'sessao_id', NEW.sessao_id,
    'created_at', NEW.created_at
  );

  -- Make async HTTP request to edge function
  SELECT net.http_post(
    url := supabase_url || '/functions/v1/send-whatsapp-contact-email',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || service_key
    ),
    body := payload
  ) INTO request_id;

  -- Log the request
  RAISE NOTICE 'Email notification request sent with ID: %', request_id;

  RETURN NEW;
EXCEPTION
  WHEN OTHERS THEN
    -- Log error but don't fail the insert
    RAISE WARNING 'Failed to send email notification: %', SQLERRM;
    RETURN NEW;
END;
$$;