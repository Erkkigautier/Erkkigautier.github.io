import { skills } from '../data/profile';
import { Section } from './Section';

export function Profile() {
  return (
    <Section
      id="perfil"
      label="01 · A qué me dedico"
      title="Desde 2021 en soporte e infraestructura TI, del ticket a la automatización."
    >
      <p className="intro">
        Técnico egresado de CIBERTEC. Trabajo en entornos híbridos, on-premise y cloud. Uso la
        tecnología para resolver incidencias y también para que la organización trabaje más rápido.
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
