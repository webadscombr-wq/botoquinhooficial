import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://aajwakevfwomakdxsgfl.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFhandha2V2ZndvbWFrZHhzZ2ZsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjIzNDk2MTEsImV4cCI6MjA3NzkyNTYxMX0.ctgRFfOC7xSeG6LVpBGUy61X59yE9kxyCeUhG99U_-s';

if (!import.meta.env.VITE_SUPABASE_URL) {
  console.warn('⚠️ Usando valores padrão do Supabase (variáveis de ambiente não carregadas)');
} else {
  console.log('✅ Supabase configurado com sucesso');
  console.log('URL:', supabaseUrl);
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface Depoimento {
  id: string;
  nome_cliente: string;
  depoimento: string;
  rating: number;
  foto_url?: string;
  exibir: boolean;
  created_at: string;
}

export interface ConfiguracaoUrgencia {
  id: string;
  vagas_disponiveis: number;
  vagas_totais: number;
  data_fim_countdown: string;
  ativo: boolean;
}

export const getDepoimentos = async () => {
  const { data, error } = await supabase
    .from('depoimentos')
    .select('*')
    .eq('exibir', true)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as Depoimento[];
};

export const getConfiguracaoUrgencia = async () => {
  const { data, error } = await supabase
    .from('configuracoes_urgencia')
    .select('*')
    .eq('ativo', true)
    .maybeSingle();

  if (error) throw error;
  return data as ConfiguracaoUrgencia | null;
};

export const trackEvent = async (tipoEvento: string, dadosEvento: Record<string, any> = {}) => {
  const sessaoId = sessionStorage.getItem('session_id') || crypto.randomUUID();
  sessionStorage.setItem('session_id', sessaoId);

  const { error } = await supabase
    .from('eventos_analytics')
    .insert([{
      tipo_evento: tipoEvento,
      sessao_id: sessaoId,
      dados_evento: dadosEvento
    }]);

  if (error) console.error('Error tracking event:', error);
};
