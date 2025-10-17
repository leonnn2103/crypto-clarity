import { useEffect, useState } from 'react';
import { apiClient } from '../lib/api';
import { Link } from 'react-router-dom';

export default function LessonExplorer() {
  const [lessons, setLessons] = useState<{id:number; title:string; is_premium:boolean;}[]>([]);

  useEffect(() => {
    (async () => {
      const api = await apiClient();
      const { data } = await api.get('/api/lessons');
      setLessons(data);
    })();
  }, []);

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">Lessons</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {lessons.map(l => (
          <Link key={l.id} to={/app/lessons/} className="card hover:border-accent">
            <div className="flex items-center justify-between">
              <div>{l.title}</div>
              {l.is_premium && <span className="text-accent">🔒 Premium</span>}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
