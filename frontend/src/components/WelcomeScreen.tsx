import { useEffect, useState } from 'react';
import { login, register, resetPassword, auth } from '../lib/firebase';
import { useNavigate } from 'react-router-dom';

export default function WelcomeScreen() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<'login'|'signup'|'reset'>('signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const unsub = auth.onAuthStateChanged(u => { if (u) navigate('/app'); });
    return () => unsub();
  }, [navigate]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage('');
    try {
      if (mode === 'login') await login(email, password);
      else if (mode === 'signup') await register(email, password);
      else if (mode === 'reset') { await resetPassword(email); setMessage('Reset email sent'); return; }
    } catch (e: any) {
      setMessage(e.message || 'Error');
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-6" style={{background:'#0D0D0D'}}>
      <div className="w-full max-w-md card">
        <div className="flex items-center gap-3 mb-6">
          <img src="/logo.png" alt="Crypto Clarity" className="h-10 w-10" />
          <div>
            <div className="text-xl font-bold">Crypto Clarity</div>
            <div className="text-sm text-neutral-400">Understand Crypto. Clearly.</div>
          </div>
        </div>
        <div className="flex gap-2 mb-4">
          <button className={tn } onClick={()=>setMode('signup')}>Sign up</button>
          <button className={tn } onClick={()=>setMode('login')}>Log in</button>
          <button className={tn } onClick={()=>setMode('reset')}>Reset</button>
        </div>
        <form onSubmit={onSubmit} className="space-y-3">
          <input className="w-full px-3 py-2 rounded bg-neutral-800 border border-neutral-700" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          {mode!=='reset' && (
            <input className="w-full px-3 py-2 rounded bg-neutral-800 border border-neutral-700" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          )}
          <button className="btn w-full" type="submit">{mode==='login'?'Log in':mode==='signup'?'Create account':'Send reset email'}</button>
          {message && <div className="text-sm text-red-400">{message}</div>}
        </form>
      </div>
    </div>
  );
}
