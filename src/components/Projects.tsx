import { projects } from '../data/profile';
import { ExternalLink } from './ExternalLink';
import { ProjectScreen } from './ProjectScreen';
import { Section } from './Section';

export function Projects() {
  return (
    <Section id="proyectos" label="05 · Proyectos" title="Cosas que construyo para aprender.">
      <ul className="projects">
        {projects.map((p) => (
          <li className="project" key={p.name}>
            <ProjectScreen screen={p.screen} />
            <div className="project__body">
              <p className="label">{p.stack}</p>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              {(p.demo || p.code) && (
                <p className="project__links">
                  {p.demo && (
                    <ExternalLink href={p.demo} aria-label={`Ver demo de ${p.name}`}>
                      Ver demo <span aria-hidden="true">↗</span>
                    </ExternalLink>
                  )}
                  {p.code && (
                    <ExternalLink href={p.code} aria-label={`Código de ${p.name} en GitHub`}>
                      Código <span aria-hidden="true">↗</span>
                    </ExternalLink>
                  )}
                </p>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
