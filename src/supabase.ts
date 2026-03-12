import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://lxcmddvmyyexpbxydhse.supabase.co";
const supabaseAnonKey = "sb_publishable_uTxPdzxHiQLyJM9DQiqhFw_c50Fb4Nx";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);