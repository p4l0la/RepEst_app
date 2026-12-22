import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder-iremujer.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-anon-key';

export const isSupabaseConfigured = Boolean(
  import.meta.env.VITE_SUPABASE_URL && 
  import.meta.env.VITE_SUPABASE_ANON_KEY &&
  !import.meta.env.VITE_SUPABASE_URL.includes('placeholder')
);

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Servicio unificado con fallback inteligente:
 * Si Supabase está configurado, usa las tablas de la BD remota en tiempo real.
 * Si no, usa el Mock Store reactivo en memoria / localStorage para pruebas inmediatas.
 */
export const iremujerDbService = {
  isConfigured: () => isSupabaseConfigured,
  
  // Realtime subscription helper
  subscribeToReportes: (onInsert, onUpdate, onDelete) => {
    if (!isSupabaseConfigured) return null;
    
    return supabase
      .channel('public:reportes')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'reportes' }, payload => {
        if (onInsert) onInsert(payload.new);
      })
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'reportes' }, payload => {
        if (onUpdate) onUpdate(payload.new);
      })
      .on('postgres_changes', { event: 'DELETE', schema: 'public', table: 'reportes' }, payload => {
        if (onDelete) onDelete(payload.old);
      })
      .subscribe();
  }
};
