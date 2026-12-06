import { person } from '../data/profile';

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot__inner">
        <span className="label">
          © {new Date().getFullYear()} {person.name}
        </span>
        <a className="label" href="#inicio">
          Volver arriba ↑
        </a>
      </div>
    </footer>
  );
}
