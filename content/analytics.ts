// Where the private analytics live (Supabase project "tahminbinmoin's Project").
// The publishable key is meant to be public: on its own it can only call the
// tracking functions and the password-protected admin functions.
export const ANALYTICS = {
  url: "https://rhjmsbofqwtvmzlktuxo.supabase.co",
  key: "sb_publishable_28-2HuEweT0VeeP2qAzgHQ_jxOdIGa-",
};

export async function rpc<T = unknown>(fn: string, args: Record<string, unknown>, init?: RequestInit): Promise<T> {
  const res = await fetch(`${ANALYTICS.url}/rest/v1/rpc/${fn}`, {
    method: "POST",
    headers: { apikey: ANALYTICS.key, "Content-Type": "application/json" },
    body: JSON.stringify(args),
    cache: "no-store",
    ...init,
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) throw new Error((data && (data.message || data.hint)) || `HTTP ${res.status}`);
  return data as T;
}
