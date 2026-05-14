/*
  # Corrigir Política RLS para Contatos WhatsApp

  1. Mudanças
    - Remove a política RLS existente que estava incorreta
    - Cria nova política que permite inserções públicas (anon e authenticated)
    - Mantém a segurança impedindo leitura não autorizada

  2. Segurança
    - Permite INSERT para usuários anônimos (necessário para o formulário)
    - Não permite SELECT/UPDATE/DELETE por usuários não autenticados
*/

-- Remove a política existente
DROP POLICY IF EXISTS "Anyone can insert WhatsApp contacts" ON contatos_whatsapp;

-- Cria nova política correta para INSERT
CREATE POLICY "Allow public insert on WhatsApp contacts"
  ON contatos_whatsapp
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
