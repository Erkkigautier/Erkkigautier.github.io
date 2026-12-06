import { jobs } from '../data/profile';

export function Experience() {
  return (
    <section className="band" id="experiencia" aria-labelledby="experiencia-h">
      <div className="wrap">
        <p className="label label--dark">02 · Experiencia</p>
        <h2 id="experiencia-h" className="heading">
          Trayectoria
        </h2>
        <ol className="timeline">
          {jobs.map((job) => (
            <li className={job.tasks.length ? 'job' : 'job job--compact'} key={job.period}>
              <div className="job__meta">
                <span className="label label--dark">{job.period}</span>
                {job.current && <span className="live">Actual</span>}
              </div>
              <h3>{job.role}</h3>
              <p className="job__org">{job.org}</p>
              {job.tasks.length > 0 && (
                <ul>
                  {job.tasks.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
