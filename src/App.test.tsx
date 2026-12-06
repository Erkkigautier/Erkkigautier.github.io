import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { journey, navItems, principles, projects } from './data/profile';

class IO {
  observe() {}
  disconnect() {}
  unobserve() {}
}
globalThis.IntersectionObserver = IO as unknown as typeof IntersectionObserver;

describe('App', () => {
  it('muestra el nombre como único h1', () => {
    render(<App />);
    const h1 = screen.getAllByRole('heading', { level: 1 });
    expect(h1).toHaveLength(1);
    expect(h1[0]).toHaveTextContent('Erick');
  });

  it('cada enlace del menú apunta a una sección existente', () => {
    const { container } = render(<App />);
    for (const item of navItems) {
      expect(container.querySelector(`#${item.id}`)).not.toBeNull();
    }
  });

  it('muestra recorrido, principios y proyectos completos', () => {
    render(<App />);
    const hops = document.getElementById('recorrido')!;
    expect(within(hops).getAllByRole('heading', { level: 3 })).toHaveLength(journey.length);
    const how = document.getElementById('como-trabajo')!;
    expect(within(how).getAllByRole('heading', { level: 3 })).toHaveLength(principles.length);
    const proj = document.getElementById('proyectos')!;
    expect(within(proj).getAllByRole('heading', { level: 3 })).toHaveLength(projects.length);
  });

  it('los enlaces externos abren en pestaña nueva de forma segura', () => {
    render(<App />);
    const external = screen
      .getAllByRole('link')
      .filter((a) => a.getAttribute('href')?.startsWith('http'));
    expect(external.length).toBeGreaterThan(0);
    for (const a of external) {
      expect(a).toHaveAttribute('target', '_blank');
      expect(a.getAttribute('rel')).toContain('noopener');
    }
  });

  it('el botón de menú abre y cierra la navegación', async () => {
    render(<App />);
    const toggle = screen.getByRole('button', { name: 'Menú' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await userEvent.keyboard('{Escape}');
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });
});
