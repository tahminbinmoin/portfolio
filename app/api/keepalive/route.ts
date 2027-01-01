import { rpc } from "@/content/analytics";

// Called once a day by Vercel Cron (see vercel.json). A free Supabase project is
// paused after a week without any requests, which silently stops the analytics;
// this tiny daily read keeps it awake even when the site has a quiet week.
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    await rpc("m_admin_status", {});
    return Response.json({ ok: true, at: new Date().toISOString() });
  } catch (e) {
    return Response.json({ ok: false, error: (e as Error).message }, { status: 503 });
  }
}
