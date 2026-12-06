import type { ProjectScreen as Screen } from '../data/profile';

const modifier: Record<Screen['kind'], string> = {
  brand: 'project__screen--blue',
  seats: '',
  cli: 'project__screen--dark',
  kanban: 'project__screen--chalk',
};

// Asientos de la van: 0 = conductor, true = reservado.
const seats: (boolean | 'drv')[] = ['drv', false, false, true, false, false, true, false];

function Body({ screen }: { screen: Screen }) {
  switch (screen.kind) {
    case 'brand':
      return (
        <>
          <span className="screen__title">{screen.title}</span>
          <span className="screen__sub">{screen.sub}</span>
        </>
      );
    case 'seats':
      return (
        <span className="seats">
          {seats.map((s, i) => (
            <i key={i} className={s === 'drv' ? 'seat seat--drv' : s ? 'seat seat--on' : 'seat'} />
          ))}
        </span>
      );
    case 'cli':
      return (
        <code className="screen__cli">
          {screen.lines.map((l) => (
            <span key={l}>{l}</span>
          ))}
        </code>
      );
    case 'kanban':
      return (
        <span className="kanban">
          {screen.columns.map((c) => (
            <b key={c}>{c}</b>
          ))}
          {Array.from({ length: 5 }, (_, i) => (
            <i key={i} />
          ))}
        </span>
      );
  }
}

export function ProjectScreen({ screen }: { screen: Screen }) {
  return (
    <div className={`project__screen ${modifier[screen.kind]}`.trim()} aria-hidden="true">
      <span className="screen__bar">
        <i />
        <i />
        <i />
      </span>
      <Body screen={screen} />
    </div>
  );
}
