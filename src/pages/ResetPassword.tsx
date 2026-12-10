import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { supabase } from '@/integrations/supabase/client';
const ResetPassword = () => {
  const [recovery, setRecovery] = useState(window.location.hash.includes('type=recovery'));
  const [password, setPassword] = useState(''); const [confirmation, setConfirmation] = useState('');
  const [notice, setNotice] = useState(''); const [busy, setBusy] = useState(false); const [done, setDone] = useState(false);
  useEffect(() => { const { data: { subscription } } = supabase.auth.onAuthStateChange(event => { if (event === 'PASSWORD_RECOVERY') setRecovery(true); }); return () => subscription.unsubscribe(); }, []);
  return <main className="flex min-h-screen items-center justify-center bg-background px-6"><Helmet><title>Reset Password — Tarun Dodiya</title><meta name="robots" content="noindex,nofollow" /></Helmet><div className="w-full max-w-md border border-hairline bg-card p-8"><h1 className="text-2xl font-semibold">Set a new password</h1>{done ? <><p className="mt-4">Your password has been updated.</p><Button asChild className="mt-6"><Link to="/admin">Open admin inbox</Link></Button></> : recovery ? <form className="mt-6 space-y-4" onSubmit={async e => { e.preventDefault(); if (password !== confirmation) { setNotice('Passwords do not match.'); return; } setBusy(true); const { error } = await supabase.auth.updateUser({ password }); setBusy(false); if (error) setNotice(error.message); else setDone(true); }}><Label htmlFor="new-password">New password</Label><Input id="new-password" type="password" autoComplete="new-password" minLength={8} maxLength={128} value={password} onChange={e => setPassword(e.target.value)} required /><Label htmlFor="confirm-password">Confirm password</Label><Input id="confirm-password" type="password" autoComplete="new-password" minLength={8} maxLength={128} value={confirmation} onChange={e => setConfirmation(e.target.value)} required /><Button type="submit" disabled={busy}>{busy ? 'Saving…' : 'Update password'}</Button></form> : <p className="mt-4 text-muted-foreground">Open the password recovery link from your email, or request a new link from the admin sign-in page.</p>}{notice && <p role="status" className="mt-4 text-sm text-destructive">{notice}</p>}<Button variant="link" asChild className="mt-4"><Link to="/admin">Back to sign in</Link></Button></div></main>;
};
export default ResetPassword;
