import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App shell', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
    }).compileComponents();
  });

  async function render() {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    return fixture.nativeElement as HTMLElement;
  }

  it('renders the brand in the sidebar', async () => {
    const el = await render();
    expect(el.querySelector('aside')?.textContent).toContain('Bloom');
  });

  it('renders exactly four nav links pointing at the feature routes', async () => {
    const el = await render();
    const hrefs = Array.from(el.querySelectorAll('nav a')).map(a => a.getAttribute('href'));
    expect(hrefs).toEqual(['/calendar', '/workouts', '/measurements', '/plans']);
  });

  it('marks the link of the current route as active', async () => {
    const fixture = TestBed.createComponent(App);
    await TestBed.inject(Router).navigateByUrl('/workouts');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const current = Array.from(el.querySelectorAll('nav a[aria-current="page"]'));
    expect(current.map(a => a.getAttribute('href'))).toEqual(['/workouts']);
    expect(el.querySelector('main h1')?.textContent?.trim()).toBe('Workouts');
  });

  it('no longer renders the hello smoke test', async () => {
    const el = await render();
    expect(el.textContent).not.toContain('Backend says');
  });
});
