import type { AnchorHTMLAttributes } from 'react';

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

/** Enlace a otro sitio: abre en pestaña nueva sin exponer window.opener. */
export function ExternalLink({ children, ...rest }: Props) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...rest}>
      {children}
      <span className="sr-only"> (abre en una pestaña nueva)</span>
    </a>
  );
}
