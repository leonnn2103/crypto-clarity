import { useEffect, useState } from 'react';
import { apiClient } from '../lib/api';
import { useParams, Link } from 'react-router-dom';

export default function LessonViewer() {
  const { id } = useParams();
  const [lesson, setLesson] = useState<any>(null);

  useEffect(() => {
    (async () => {
      const api = await apiClient();
      const { data } = await api.get(/api/lessons/);
      setLesson(data);
    })();
  }, [id]);

  if (!lesson) return <div className="p-6">Loading...</div>;

  return (
    <div className="p-6 space-y-4">
      <div className="flex items-center gap-3">
        <img src="/logo.png" alt="logo" className="h-8 w-8" />
        <h1 className="text-2xl font-bold">{lesson.title}</h1>
      </div>
      {lesson.is_premium && <div className="text-accent">Premium</div>}
      <article className="prose prose-invert max-w-none">
        <pre className="whitespace-pre-wrap">{lesson.content}</pre>
      </article>
      <div className="card">
        <h2 className="font-semibold mb-2">Quiz</h2>
        <div className="text-sm text-neutral-400">(Placeholder auto-graded quiz)</div>
      </div>
      <div className="card">
        <h2 className="font-semibold mb-2">Simulation</h2>
        <iframe src={lesson.simulation_url} className="w-full h-80 bg-black" title="simulation" />
      </div>
      <Link to="/app/premium" className="btn">Unlock Premium (£70)</Link>
    </div>
  );
}
