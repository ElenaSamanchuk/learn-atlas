const STORAGE_KEY = 'learn-atlas-progress';

type ProgressMap = Record<string, boolean>;

function readProgress(): ProgressMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as ProgressMap;
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

function writeProgress(map: ProgressMap) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
}

export function isChapterComplete(chapterId: string): boolean {
  return Boolean(readProgress()[chapterId]);
}

export function setChapterComplete(chapterId: string, complete: boolean) {
  const map = readProgress();
  if (complete) {
    map[chapterId] = true;
  } else {
    delete map[chapterId];
  }
  writeProgress(map);
}

export function countCompleted(chapterIds: string[]): number {
  const map = readProgress();
  return chapterIds.filter((id) => map[id]).length;
}

export function progressPercent(chapterIds: string[]): number {
  if (chapterIds.length === 0) return 0;
  return Math.round((countCompleted(chapterIds) / chapterIds.length) * 100);
}
