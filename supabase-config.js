// F.A.S.P.A.S — Supabase connection (replaces firebase-config.js)
// Both values below are PUBLIC and safe to keep in the site files.
// The anon key is on Supabase: Project Settings > API Keys > anon / publishable key.
import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm";

export const SUPABASE_URL = "https://lcowwxqqxunhogntlkql.supabase.co";
export const SUPABASE_ANON_KEY = "sb_publishable_xtqdsdyN1yUMFucNA362Uw_x9iiHxl7";

const STORAGE_KEY = 'faspas-auth';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: false,
    storageKey: STORAGE_KEY
  }
});

// The login saved on this phone, read without any network (used when data is off).
function savedUser(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    const v = raw ? JSON.parse(raw) : null;
    return (v && v.user && v.user.id) ? v.user : null;
  }catch(e){ return null; }
}
export function hasSavedLogin(){ return !!savedUser(); }

// The signed-in student, or null. Falls back to the saved login when offline.
export async function getSessionUser(){
  try{
    const { data } = await supabase.auth.getSession();
    if(data && data.session && data.session.user) return data.session.user;
  }catch(e){}
  if(typeof navigator !== 'undefined' && navigator.onLine === false) return savedUser();
  return null;
}

// Fresh access token for calls to our own /api/* endpoints.
export async function getToken(){
  try{
    const { data } = await supabase.auth.getSession();
    return (data && data.session) ? data.session.access_token : '';
  }catch(e){ return ''; }
}

// Runs cb(user) once with the signed-in student (pages are already protected by auth-guard.js).
export function onUser(cb){
  getSessionUser().then(u => { if(u) cb(u); });
}
