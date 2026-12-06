import { studies } from '../data/profile';
import { Section } from './Section';

export function Studies() {
  return (
    <Section id="estudios" label="03 · Estudios" title="Formación">
      <ul className="edu">
        {studies.map((s) => (
          <li className={s.main ? 'edu__item edu__item--main' : 'edu__item'} key={s.title}>
            <span className="label">{s.period}</span>
            <h3>{s.title}</h3>
            <p>{s.school}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
