export function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? '';
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim() ?? '';
  const isConfigured =
    Boolean(url) &&
    Boolean(anonKey) &&
    anonKey !== 'your-supabase-anon-or-publishable-key' &&
    /^https?:\/\//i.test(url);

  return {
    url,
    anonKey,
    isConfigured,
    siteUrl:
      process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'http://localhost:3000',
  };
}
