import type { ReactNode } from 'react';
export function ProjectCard({
  id,
  category,
  title,
  description,
  visual,
  actions,
  status = '',
  badge,
  size,
}: {
  id?: string;
  category: string;
  title: string;
  description: string;
  visual: ReactNode;
  actions: ReactNode;
  status?: string;
  badge?: string;
  size: 'wide' | 'feature' | 'third' | 'half';
}) {
  return (
    <article className={'card ' + size} id={id}>
      <div className={'card-visual' + (id ? ' visual-' + id : '')}>{visual}</div>
      <div className="card-copy">
        <p className="kind">
          {category}
          {badge && <span className="badge">{badge}</span>}
        </p>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="card-footer">
          <div className="actions">{actions}</div>
          <p className="status" role="status">
            {status}
          </p>
        </div>
      </div>
    </article>
  );
}
