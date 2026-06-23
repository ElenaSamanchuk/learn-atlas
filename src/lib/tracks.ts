import type { Track } from '../types';
import { htmlChapterIds } from './chapters';

export const tracks: Track[] = [
  {
    id: 'html',
    title: 'HTML',
    subtitle: 'Семантика и структура',
    description:
      'Пять глав: от смысловых тегов до каркаса страницы. Практика, самопроверка и глоссарий в каждой главе.',
    status: 'available',
    icon: '◈',
    accent: '#3dd6c6',
    chapterIds: htmlChapterIds,
  },
  {
    id: 'css',
    title: 'CSS',
    subtitle: 'Визуальный слой',
    description: 'Селекторы, поток, flex/grid, адаптив и доступные состояния — в разработке.',
    status: 'soon',
    icon: '◇',
    accent: '#7c9cff',
  },
  {
    id: 'javascript',
    title: 'JavaScript',
    subtitle: 'Логика в браузере',
    description: 'DOM, события, асинхронность и модули — скоро.',
    status: 'soon',
    icon: '◆',
    accent: '#f5b942',
  },
  {
    id: 'node',
    title: 'Node.js',
    subtitle: 'Сервер и инструменты',
    description: 'HTTP, файлы, npm и мини‑API — скоро.',
    status: 'soon',
    icon: '◉',
    accent: '#6ee7a8',
  },
];

export function getTrack(id: string): Track | undefined {
  return tracks.find((track) => track.id === id);
}
