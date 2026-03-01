import { createClient } from '@supabase/supabase-js';

// Use environment variables for Supabase connection. 
// For demo purposes or if the user creates a real project, they should place them in .env.local
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://cwliijkgcbaqsbikojuu.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sbp_c952783ccbbd6b8d9b008e3b469d1868a4e6b4c9';
export const supabase = createClient(supabaseUrl, supabaseKey);
