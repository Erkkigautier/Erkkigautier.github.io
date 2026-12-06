import { principles } from '../data/profile';
import { Section } from './Section';

export function Approach() {
  return (
    <Section id="como-trabajo" label="02 · Cómo trabajo" title="Cuatro ideas que guían mi trabajo.">
      <ol className="principles">
        {principles.map((p) => (
          <li className="principle" key={p.n}>
            <span className="principle__n" aria-hidden="true">
              {p.n}
            </span>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
