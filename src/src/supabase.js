import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://vxjcvuczvoujswbalogd.supabase.co';

const supabaseKey = 'sb_publishable_BKAEG56mpEOaJyHTodbS0A_YKJy2iL7';

export const supabase = createClient(supabaseUrl, supabaseKey);
