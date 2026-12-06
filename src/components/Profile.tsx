import { skills } from '../data/profile';
import { Section } from './Section';

export function Profile() {
  return (
    <Section
      id="que-hago"
      label="01 · Qué hago"
      title="Mantengo en orden lo que hace funcionar a una organización."
    >
      <p className="intro">
        Trabajo en entornos híbridos, on-premise y cloud. Uso la tecnología para resolver
        incidencias, y también para que la organización trabaje más rápido.
      </p>
      <ul className="skills">
        {skills.map((s) => (
          <li className="skill" key={s.title}>
            <p className="label">{s.area}</p>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
