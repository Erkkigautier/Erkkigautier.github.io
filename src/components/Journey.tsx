import { journey, journeyIntro } from '../data/profile';

export function Journey() {
  return (
    <section className="band" id="recorrido" aria-labelledby="recorrido-h">
      <div className="wrap">
        <p className="label label--dark">03 · Recorrido</p>
        <h2 id="recorrido-h" className="heading">
          Del helpdesk a la automatización.
        </h2>
        <p className="intro intro--dark">{journeyIntro}</p>
        <ol className="hops">
          {journey.map((h) => (
            <li className={h.current ? 'hop hop--now' : 'hop'} key={h.place}>
              <span className="hop__node" aria-hidden="true" />
              <span className="label label--dark">
                {h.year}
                {h.current && ' · hoy'}
              </span>
              <h3>{h.role}</h3>
              <p>{h.place}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
