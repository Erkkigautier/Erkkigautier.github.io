import { events } from '../data/profile';
import { Section } from './Section';

export function Events() {
  return (
    <Section id="eventos" label="05 · Eventos" title="Comunidad y actualización">
      <ol className="events">
        {events.map((e) => (
          <li className="event" key={e.name}>
            <time className="event__date" dateTime={e.datetime}>
              <span>{e.big}</span> {e.rest}
            </time>
            <div>
              <h3>{e.name}</h3>
              <p>{e.detail}</p>
            </div>
            <span className={e.mode === 'Virtual' ? 'tag tag--line' : 'tag'}>{e.mode}</span>
          </li>
        ))}
      </ol>
    </Section>
  );
}
