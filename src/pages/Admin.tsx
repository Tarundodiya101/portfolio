import { useCallback, useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowLeft, Inbox, LogOut, RefreshCw, Save, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { supabase } from '@/integrations/supabase/client';
import { lovable } from '@/integrations/lovable';
import { LovableMark } from '@lovable.dev/cloud-auth-js/react';
import { canAccessInbox } from '@/lib/inquiries';
import type { Tables } from '@/integrations/supabase/types';

const GoogleMark = () => <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>;

const Admin = () => {
  const [loading, setLoading] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [admin, setAdmin] = useState(false);
  const [inquiries, setInquiries] = useState<Tables<'contact_inquiries'>[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [signup, setSignup] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const loadInbox = useCallback(async () => {
    const { data, error } = await supabase.from('contact_inquiries').select('*').order('created_at', { ascending: false });
    if (error) { setNotice('Could not load inquiries. Please refresh.'); return; }
    setInquiries(data || []);
  }, []);
  const checkUser = useCallback(async () => {
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    setUserId(user?.id || null);
    if (!user) { setAdmin(false); setInquiries([]); setLoading(false); return; }
    const { data: roles, error } = await supabase.from('user_roles').select('role').eq('user_id', user.id);
    const allowed = !error && canAccessInbox((roles || []).map(role => role.role));
    setAdmin(allowed);
    if (allowed) {
      const { data: profile } = await supabase.from('profiles').select('display_name').eq('id', user.id).maybeSingle();
      setName(profile?.display_name || 'Tarun Dodiya');
      await loadInbox();
    } else { setInquiries([]); }
    setLoading(false);
  }, [loadInbox]);
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => { window.setTimeout(() => void checkUser(), 0); });
    void checkUser();
    return () => subscription.unsubscribe();
  }, [checkUser]);

  const submitAuth = async (event: React.FormEvent) => {
    event.preventDefault(); setBusy(true); setNotice('');
    try {
      if (signup) {
        const { error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${window.location.origin}/admin`, data: { full_name: name.trim().slice(0, 100) } } });
        if (error) throw error;
        setNotice('Check your email to confirm your account. Only the approved owner receives admin access.');
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
      }
    } catch (error) { setNotice(error instanceof Error ? error.message : 'Sign-in failed. Please try again.'); }
    finally { setBusy(false); }
  };
  const oauth = async (provider: 'google' | 'lovable') => {
    setBusy(true); setNotice('');
    try {
      const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: `${window.location.origin}/admin` });
      if (result.error) setNotice(result.error.message);
    } catch { setNotice('Could not sign in. Please try again.'); }
    finally { setBusy(false); }
  };
  const forgotPassword = async () => {
    if (!email) { setNotice('Enter your email address first.'); return; }
    setBusy(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
    setNotice(error ? error.message : 'If an account exists, a password reset link has been sent.'); setBusy(false);
  };
  const changeStatus = async (id: string, status: string) => {
    setBusy(true); const { error } = await supabase.from('contact_inquiries').update({ status }).eq('id', id);
    if (error) setNotice('Could not update this inquiry.'); else await loadInbox(); setBusy(false);
  };
  const selected = inquiries.find(inquiry => inquiry.id === selectedId);
  const filtered = inquiries.filter(inquiry => (filter === 'all' || inquiry.status === filter) && `${inquiry.name} ${inquiry.email} ${inquiry.subject}`.toLowerCase().includes(search.toLowerCase()));
  return <main className="min-h-screen bg-background px-6 py-8">
    <Helmet><title>Admin Inbox — Tarun Dodiya</title><meta name="robots" content="noindex,nofollow" /></Helmet>
    <div className="mx-auto max-w-6xl">
      <Button asChild variant="ghost" className="mb-8"><Link to="/"><ArrowLeft />Back to portfolio</Link></Button>
      {loading ? <p role="status" className="py-20 text-center text-muted-foreground">Checking your access…</p> : !userId ? <div className="mx-auto max-w-md border border-hairline bg-card p-7">
        <ShieldCheck className="mb-5 h-8 w-8 text-primary" /><h1 className="text-3xl font-semibold">Admin sign in</h1><p className="mt-3 text-sm text-muted-foreground">Private contact inbox for Tarun Dodiya.</p>
        <div className="mt-6 grid gap-3"><Button variant="outline" className="google-sign-in" disabled={busy} onClick={() => void oauth('google')}><GoogleMark />Continue with Google</Button><Button variant="outline" disabled={busy} onClick={() => void oauth('lovable')}><LovableMark />Continue with Lovable</Button></div>
        <form onSubmit={submitAuth} className="mt-6 space-y-4">
          {signup && <div><Label htmlFor="admin-name">Display name</Label><Input id="admin-name" value={name} onChange={e => setName(e.target.value)} maxLength={100} required /></div>}
          <div><Label htmlFor="admin-email">Email</Label><Input id="admin-email" type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} maxLength={255} required /></div>
          <div><Label htmlFor="admin-password">Password</Label><Input id="admin-password" type="password" autoComplete={signup ? 'new-password' : 'current-password'} value={password} onChange={e => setPassword(e.target.value)} minLength={8} maxLength={128} required /></div>
          <Button type="submit" disabled={busy} className="w-full">{busy ? 'Please wait…' : signup ? 'Create account' : 'Sign in'}</Button>
        </form>
        <div className="mt-3 flex flex-wrap justify-between"><Button variant="link" size="sm" onClick={() => { setSignup(!signup); setNotice(''); }}>{signup ? 'Already have an account?' : 'Create owner account'}</Button><Button variant="link" size="sm" disabled={busy} onClick={() => void forgotPassword()}>Forgot password?</Button></div>
      </div> : !admin ? <div className="mx-auto max-w-lg py-20 text-center"><ShieldCheck className="mx-auto h-10 w-10 text-muted-foreground" /><h1 className="mt-5 text-2xl font-semibold">Admin access required</h1><p className="mt-3 text-muted-foreground">This account does not have permission to view contact inquiries.</p><Button className="mt-6" onClick={() => void supabase.auth.signOut()}>Sign out</Button></div> : <>
        <header className="flex flex-wrap items-center justify-between gap-5 border-b border-hairline pb-6"><div><p className="eyebrow">Portfolio / Admin</p><h1 className="mt-2 text-3xl font-semibold">Contact inbox</h1></div><div className="flex gap-2"><Button variant="outline" size="icon" title="Refresh inbox" aria-label="Refresh inbox" onClick={() => void loadInbox()}><RefreshCw /></Button><Button variant="outline" onClick={() => void supabase.auth.signOut()}><LogOut />Sign out</Button></div></header>
        <div className="my-6 flex flex-wrap gap-6 text-sm text-muted-foreground"><span><strong className="text-foreground">{inquiries.length}</strong> inquiries</span><span><strong className="text-primary">{inquiries.filter(i => i.status === 'new').length}</strong> new</span></div>
        <div className="mb-6 flex flex-wrap items-end gap-3"><div className="min-w-0 flex-1"><Label htmlFor="inquiry-search">Search inquiries</Label><Input id="inquiry-search" value={search} onChange={e => setSearch(e.target.value)} placeholder="Name, email or subject" /></div><div><Label htmlFor="inquiry-filter">Status</Label><select id="inquiry-filter" value={filter} onChange={e => setFilter(e.target.value)} className="block h-10 rounded-md border border-input bg-card px-3 text-sm"><option value="all">All statuses</option><option value="new">New</option><option value="read">Read</option><option value="replied">Replied</option></select></div></div>
        <div className="grid gap-8 lg:grid-cols-2"><div className="divide-y divide-hairline border-y border-hairline">{filtered.length ? filtered.map(inquiry => <Button variant="ghost" key={inquiry.id} onClick={() => setSelectedId(inquiry.id)} className="h-auto w-full justify-start whitespace-normal rounded-none px-3 py-5 text-left"><div className="w-full min-w-0"><div className="flex justify-between gap-3"><span className="font-semibold">{inquiry.name}</span><span className="text-xs capitalize text-primary">{inquiry.status}</span></div><p className="mt-1 break-words text-sm">{inquiry.subject}</p><p className="mt-2 text-xs text-muted-foreground">{new Date(inquiry.created_at).toLocaleString()}</p></div></Button>) : <div className="py-16 text-center text-muted-foreground"><Inbox className="mx-auto mb-3 h-8 w-8" /><p>No inquiries found.</p></div>}</div>
          <div className="min-w-0">{selected ? <section className="border border-hairline bg-card p-6"><p className="eyebrow">{new Date(selected.created_at).toLocaleString()}</p><h2 className="mt-3 break-words text-xl font-semibold">{selected.subject}</h2><p className="mt-4 text-sm">{selected.name}</p><a className="break-all text-sm text-primary" href={`mailto:${selected.email}`}>{selected.email}</a><p className="mt-6 whitespace-pre-wrap break-words text-sm leading-relaxed">{selected.message}</p><div className="mt-6 flex flex-wrap gap-2"><Button asChild><a href={`mailto:${selected.email}?subject=${encodeURIComponent('Re: ' + selected.subject)}`}>Reply by email</a></Button><Button variant="outline" disabled={busy} onClick={() => void changeStatus(selected.id, 'read')}>Mark read</Button><Button variant="outline" disabled={busy} onClick={() => void changeStatus(selected.id, 'replied')}>Mark replied</Button></div></section> : <p className="py-12 text-sm text-muted-foreground">Select an inquiry to read its message.</p>}</div>
        </div>
        <form className="mt-12 flex max-w-md items-end gap-3 border-t border-hairline pt-6" onSubmit={async e => { e.preventDefault(); setBusy(true); const { error } = await supabase.from('profiles').update({ display_name: name.trim().slice(0, 100) }).eq('id', userId); setNotice(error ? 'Could not save profile.' : 'Profile saved.'); setBusy(false); }}><div className="flex-1"><Label htmlFor="profile-name">Display name</Label><Input id="profile-name" value={name} onChange={e => setName(e.target.value)} maxLength={100} required /></div><Button type="submit" size="icon" disabled={busy} title="Save profile" aria-label="Save profile"><Save /></Button></form>
      </>}
      {notice && <p role="status" className="mx-auto mt-6 max-w-lg text-sm text-primary">{notice}</p>}
    </div>
  </main>;
};
export default Admin;
