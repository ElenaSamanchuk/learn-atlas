import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

type ProseContentProps = {
  html: string;
  trackId: string;
};

export function ProseContent({ html, trackId }: ProseContentProps) {
  const rootRef = useRef<HTMLElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const links = root.querySelectorAll<HTMLAnchorElement>('a[href$=".html"]');
    const disposers: Array<() => void> = [];

    links.forEach((link) => {
      const href = link.getAttribute('href');
      if (!href) return;

      const chapterId = href.replace(/\.html$/, '');
      const path = `/${trackId}/${chapterId}`;

      const onClick = (event: MouseEvent) => {
        event.preventDefault();
        navigate(path);
      };

      link.setAttribute('href', path);
      link.addEventListener('click', onClick);
      disposers.push(() => link.removeEventListener('click', onClick));
    });

    return () => {
      disposers.forEach((dispose) => dispose());
    };
  }, [html, navigate, trackId]);

  return (
    <article
      ref={rootRef}
      className="learn-prose"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
