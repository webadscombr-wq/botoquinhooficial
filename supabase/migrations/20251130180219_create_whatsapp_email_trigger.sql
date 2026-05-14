/*
  # Create Database Trigger for WhatsApp Contact Email Notifications

  1. Changes
    - Create a trigger function that calls the edge function when a new WhatsApp contact is inserted
    - Create a trigger on the contatos_whatsapp table to automatically send email notifications
    - Uses pg_net extension to make HTTP requests to the edge function

  2. Security
    - Function runs with SECURITY DEFINER to allow network access
    - Only triggers on INSERT operations
    - Handles errors gracefully without blocking the insert

  3. Important Notes
    - This ensures every new WhatsApp contact automatically triggers an email to contato@grclinica.com.br
    - The trigger is asynchronous - if email fails, the contact is still saved
    - Uses Supabase's pg_net extension for HTTP requests
*/

-- Enable pg_net extension if not already enabled
CREATE EXTENSION IF NOT EXISTS pg_net;

-- Create function to send email notification via edge function
CREATE OR REPLACE FUNCTION notify_whatsapp_contact()
RETURNS TRIGGER
SECURITY DEFINER
SET search_path = public
LANGUAGE plpgsql
AS $$
DECLARE
  request_id bigint;
  payload jsonb;
BEGIN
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
    url := current_setting('app.settings.supabase_url') || '/functions/v1/send-whatsapp-contact-email',
    headers := jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', 'Bearer ' || current_setting('app.settings.service_role_key')
    ),
    body := payload
  ) INTO request_id;

  -- Log the request (optional)
  RAISE NOTICE 'Email notification request sent with ID: %', request_id;

  RETURN NEW;
EXCEPTION
  WHEN OTHERS THEN
    -- Log error but don't fail the insert
    RAISE WARNING 'Failed to send email notification: %', SQLERRM;
    RETURN NEW;
END;
$$;

-- Create trigger on contatos_whatsapp table
DROP TRIGGER IF EXISTS on_whatsapp_contact_created ON contatos_whatsapp;

CREATE TRIGGER on_whatsapp_contact_created
  AFTER INSERT ON contatos_whatsapp
  FOR EACH ROW
  EXECUTE FUNCTION notify_whatsapp_contact();