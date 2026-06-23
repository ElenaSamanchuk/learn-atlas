import type { Chapter } from '../types';
import manifest from '../content/chapters/manifest.json';
import ch01 from '../content/chapters/01-tegi-tekst-semantika.json';
import ch02 from '../content/chapters/02-ssylki-i-izobrazheniya.json';
import ch03 from '../content/chapters/03-spiski-i-tablicy.json';
import ch04 from '../content/chapters/04-formy-i-media.json';
import ch05 from '../content/chapters/05-struktura-stranicy.json';

const chaptersById: Record<string, Chapter> = {
  [ch01.id]: ch01 as Chapter,
  [ch02.id]: ch02 as Chapter,
  [ch03.id]: ch03 as Chapter,
  [ch04.id]: ch04 as Chapter,
  [ch05.id]: ch05 as Chapter,
};

export const chapterManifest = manifest as Omit<Chapter, 'bodyHtml'>[];

export const htmlChapterIds = chapterManifest.map((chapter) => chapter.id);

export function getChapter(id: string): Chapter | undefined {
  return chaptersById[id];
}

export function getChapterMeta(id: string) {
  return chapterManifest.find((chapter) => chapter.id === id);
}

export function getAdjacentChapters(id: string) {
  const index = htmlChapterIds.indexOf(id);
  if (index === -1) return { prev: undefined, next: undefined };
  return {
    prev: index > 0 ? chaptersById[htmlChapterIds[index - 1]] : undefined,
    next:
      index < htmlChapterIds.length - 1
        ? chaptersById[htmlChapterIds[index + 1]]
        : undefined,
  };
}
