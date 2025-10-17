import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import WelcomeScreen from './components/WelcomeScreen';
import LessonExplorer from './components/LessonExplorer';
import LessonViewer from './components/LessonViewer';
import PremiumUnlock from './components/PremiumUnlock';
import { auth } from './lib/firebase';
import { useEffect, useState } from 'react';
import { apiClient } from './lib/api';

function AppRoutes() {
  const [ready, setReady] = useState(false);
  const [user, setUser] = useState<any>(null);
  useEffect(() => {
    return auth.onAuthStateChanged(async u => {
      setUser(u);
      setReady(true);
      // Ensure a corresponding DB user exists for Stripe webhook premium upgrades
      if (u) {
        try {
          const api = await apiClient();
          await api.post('/api/users/register');
        } catch {
          // ignore
        }
      }
    });
  }, []);
  if (!ready) return <div className="p-6">Loading...</div>;
  return (
    <Routes>
      {!user ? (
        <>
          <Route path="/" element={<WelcomeScreen />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </>
      ) : (
        <>
          <Route path="/app" element={<LessonExplorer />} />
          <Route path="/app/lessons/:id" element={<LessonViewer />} />
          <Route path="/app/premium" element={<PremiumUnlock />} />
          <Route path="*" element={<Navigate to="/app" replace />} />
        </>
      )}
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
