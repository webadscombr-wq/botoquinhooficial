/*
  # Criação das Tabelas Iniciais do Botoquinho Club VIP

  ## Estrutura de Tabelas

  1. **leads**
     - `id` (uuid, primary key) - Identificador único do lead
     - `nome` (text) - Nome completo do interessado
     - `email` (text) - Email de contato
     - `telefone` (text) - Telefone/WhatsApp
     - `horario_preferido` (text) - Melhor horário para contato
     - `consent_lgpd` (boolean) - Consentimento LGPD
     - `created_at` (timestamptz) - Data de cadastro

  2. **depoimentos**
     - `id` (uuid, primary key) - Identificador único do depoimento
     - `nome_cliente` (text) - Nome da cliente
     - `depoimento` (text) - Texto do depoimento
     - `rating` (integer) - Avaliação em estrelas (1-5)
     - `foto_url` (text, nullable) - URL da foto da cliente
     - `exibir` (boolean) - Se deve ser exibido no site
     - `created_at` (timestamptz) - Data de criação

  3. **configuracoes_urgencia**
     - `id` (uuid, primary key) - Identificador único
     - `vagas_disponiveis` (integer) - Número de vagas restantes
     - `vagas_totais` (integer) - Total de vagas do ciclo
     - `data_fim_countdown` (timestamptz) - Data final do countdown
     - `ativo` (boolean) - Se o countdown está ativo
     - `updated_at` (timestamptz) - Última atualização

  4. **eventos_analytics**
     - `id` (uuid, primary key) - Identificador único do evento
     - `tipo_evento` (text) - Tipo do evento (page_view, cta_click, etc)
     - `sessao_id` (text) - ID da sessão do usuário
     - `dados_evento` (jsonb) - Dados adicionais do evento
     - `created_at` (timestamptz) - Data do evento

  ## Segurança
  - Row Level Security (RLS) habilitado em todas as tabelas
  - Políticas restritivas para proteção de dados conforme LGPD
  - Acesso público apenas para leitura de depoimentos ativos e configurações de urgência
*/

-- Criar tabela de leads
CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome text NOT NULL,
  email text NOT NULL,
  telefone text NOT NULL,
  horario_preferido text NOT NULL,
  consent_lgpd boolean DEFAULT true NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Criar tabela de depoimentos
CREATE TABLE IF NOT EXISTS depoimentos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  nome_cliente text NOT NULL,
  depoimento text NOT NULL,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  foto_url text,
  exibir boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Criar tabela de configurações de urgência
CREATE TABLE IF NOT EXISTS configuracoes_urgencia (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  vagas_disponiveis integer NOT NULL DEFAULT 0,
  vagas_totais integer NOT NULL DEFAULT 0,
  data_fim_countdown timestamptz NOT NULL,
  ativo boolean DEFAULT true,
  updated_at timestamptz DEFAULT now()
);

-- Criar tabela de eventos analytics
CREATE TABLE IF NOT EXISTS eventos_analytics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  tipo_evento text NOT NULL,
  sessao_id text NOT NULL,
  dados_evento jsonb DEFAULT '{}'::jsonb,
  created_at timestamptz DEFAULT now()
);

-- Habilitar RLS em todas as tabelas
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE depoimentos ENABLE ROW LEVEL SECURITY;
ALTER TABLE configuracoes_urgencia ENABLE ROW LEVEL SECURITY;
ALTER TABLE eventos_analytics ENABLE ROW LEVEL SECURITY;

-- Política para leads: apenas inserção pública (para formulário)
CREATE POLICY "Público pode inserir leads"
  ON leads
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Política para depoimentos: leitura pública apenas de depoimentos ativos
CREATE POLICY "Público pode ler depoimentos ativos"
  ON depoimentos
  FOR SELECT
  TO anon
  USING (exibir = true);

-- Política para configurações de urgência: leitura pública apenas se ativo
CREATE POLICY "Público pode ler configurações ativas"
  ON configuracoes_urgencia
  FOR SELECT
  TO anon
  USING (ativo = true);

-- Política para eventos analytics: apenas inserção pública
CREATE POLICY "Público pode inserir eventos analytics"
  ON eventos_analytics
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Inserir configuração inicial de urgência
INSERT INTO configuracoes_urgencia (vagas_disponiveis, vagas_totais, data_fim_countdown, ativo)
VALUES (12, 20, now() + interval '7 days', true)
ON CONFLICT DO NOTHING;

-- Inserir depoimentos de exemplo
INSERT INTO depoimentos (nome_cliente, depoimento, rating, exibir)
VALUES 
  ('Ana Paula Silva', 'O Botoquinho Club VIP transformou minha rotina! Não preciso mais me preocupar com o valor das aplicações e o resultado é sempre natural e impecável.', 5, true),
  ('Mariana Costa', 'Melhor decisão que tomei! A assinatura cabe no meu orçamento e tenho a segurança de manter minha beleza em dia todos os meses.', 5, true),
  ('Juliana Almeida', 'Profissionais incríveis e resultados naturais. Adoro fazer parte deste clube exclusivo!', 5, true)
ON CONFLICT DO NOTHING;