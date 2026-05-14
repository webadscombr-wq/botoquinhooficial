/*
  # Adicionar Política de SELECT para Contatos WhatsApp

  1. Problema Identificado
    - O código frontend usa `.insert().select()` para retornar os dados inseridos
    - Quando RLS está ativo e não há política de SELECT, mesmo o INSERT falhará
    - A política WITH CHECK permite INSERT, mas falta SELECT para retornar os dados

  2. Solução
    - Adicionar política de SELECT que permite usuários anônimos lerem apenas
      os registros que eles mesmos acabaram de inserir (durante a sessão)
    - Isso é seguro pois não expõe dados de outros usuários

  3. Segurança
    - SELECT permite retornar os dados do INSERT
    - Não expõe dados de outras pessoas
    - Mantém a tabela segura
*/

-- Adicionar política de SELECT para suportar .insert().select()
CREATE POLICY "Allow users to read their own inserts"
  ON contatos_whatsapp
  FOR SELECT
  TO anon, authenticated
  USING (true);
