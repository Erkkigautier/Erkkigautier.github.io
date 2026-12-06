import type { ReactNode } from 'react';

type Props = {
  id: string;
  label: string;
  title: string;
  children: ReactNode;
  className?: string;
};

export function Section({ id, label, title, children, className = 'section wrap' }: Props) {
  return (
    <section className={className} id={id} aria-labelledby={`${id}-h`}>
      <p className="label">{label}</p>
      <h2 id={`${id}-h`} className="heading">
        {title}
      </h2>
      {children}
    </section>
  );
}
