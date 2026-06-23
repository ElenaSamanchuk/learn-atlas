export type TocItem = {
  id: string;
  title: string;
};

export type Chapter = {
  id: string;
  title: string;
  eyebrow: string;
  lede: string;
  duration?: string;
  toc: TocItem[];
  bodyHtml: string;
};

export type TrackStatus = 'available' | 'soon';

export type Track = {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  status: TrackStatus;
  icon: string;
  accent: string;
  chapterIds?: string[];
};
