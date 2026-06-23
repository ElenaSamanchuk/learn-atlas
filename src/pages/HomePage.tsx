import { Link } from 'react-router-dom';
import { TrackCard } from '../components/TrackCard';
import { tracks } from '../lib/tracks';
import { htmlChapterIds } from '../lib/chapters';
import { progressPercent } from '../lib/progress';

export function HomePage() {
  const overallProgress = progressPercent(htmlChapterIds);

  return (
    <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14">
      <section className="mb-12 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-accent">
          Интерактивный курс
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold leading-tight text-ink sm:text-5xl">
          Learn Atlas — от HTML до Node.js
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          Современная обучалка с главами, практикой и прогрессом. HTML‑трек уже готов — CSS,
          JavaScript и Node.js появятся следующими.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link to="/html" className="btn-primary">
            Начать с HTML
          </Link>
          <div className="flex items-center gap-3 text-sm text-muted">
            <span>Прогресс HTML</span>
            <div className="h-2 w-32 overflow-hidden rounded-full bg-elevated">
              <div
                className="h-full rounded-full bg-accent transition-all"
                style={{ width: `${overallProgress}%` }}
              />
            </div>
            <span className="font-medium text-ink">{overallProgress}%</span>
          </div>
        </div>
      </section>

      <section>
        <h2 className="mb-6 font-display text-2xl font-semibold text-ink">Треки обучения</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {tracks.map((track) => (
            <TrackCard key={track.id} track={track} />
          ))}
        </div>
      </section>

      <section className="mt-14 glass-panel p-6 sm:p-8">
        <h2 className="font-display text-xl font-semibold text-ink">Как устроен курс</h2>
        <ul className="mt-4 grid gap-4 sm:grid-cols-3">
          <li>
            <p className="font-medium text-ink">Главы с оглавлением</p>
            <p className="mt-1 text-sm text-muted">
              Длинные методички разбиты на секции — быстрая навигация по якорям.
            </p>
          </li>
          <li>
            <p className="font-medium text-ink">Практика и самопроверка</p>
            <p className="mt-1 text-sm text-muted">
              Задания с раскрывающимися решениями и вопросами для закрепления.
            </p>
          </li>
          <li>
            <p className="font-medium text-ink">Прогресс в браузере</p>
            <p className="mt-1 text-sm text-muted">
              Отмечайте пройденные главы — данные сохраняются локально.
            </p>
          </li>
        </ul>
      </section>
    </main>
  );
}
