import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3';
const schema = z.object({ name: z.string().trim().min(1).max(100), email: z.string().trim().email().max(255), subject: z.string().trim().min(1).max(200), message: z.string().trim().min(1).max(5000), website: z.string().max(200).optional() });
Deno.serve(async (req) => {
  const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405);
  try {
    const body = await req.text();
    if (body.length > 12000) return json({ error: 'Message is too large' }, 413);
    const parsed = schema.safeParse(JSON.parse(body));
    if (!parsed.success || parsed.data.website) return json({ error: 'Please check your contact details.' }, 400);
    const url = Deno.env.get('SUPABASE_URL');
    const key = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
    if (!url || !key) return json({ error: 'Contact service is unavailable.' }, 503);
    const db = createClient(url, key);
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || req.headers.get('cf-connecting-ip') || 'unknown';
    const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(key + ip));
    const ipHash = Array.from(new Uint8Array(hash), byte => byte.toString(16).padStart(2, '0')).join('');
    const { data: allowed, error: limitError } = await db.rpc('allow_inquiry', { _ip_hash: ipHash });
    if (limitError) return json({ error: 'Contact service is unavailable.' }, 503);
    if (!allowed) return json({ error: 'Too many messages. Please try again later or call directly.' }, 429);
    const { website, ...inquiry } = parsed.data;
    const { data, error } = await db.from('contact_inquiries').insert(inquiry).select('id').single();
    if (error) return json({ error: 'Could not save your message. Please try again.' }, 500);
    return json({ id: data.id });
  } catch { return json({ error: 'Please check your message and try again.' }, 400); }
});
